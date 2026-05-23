import { pool } from "../../config/db";
import {type IIssue } from "../../types/issue.types";

export const createIssueService = async (
  payload: IIssue,
  reporter_id: number
) => {
  const { title, description, type } =
    payload;

  const result = await pool.query(
    `
    INSERT INTO issues
    (title, description, type, reporter_id)
    VALUES ($1, $2, $3, $4)
    RETURNING *
    `,
    [title, description, type, reporter_id]
  );

  return result.rows[0];
};

export const getAllIssuesService =
  async (
    sort: string,
    type?: string,
    status?: string
  ) => {
    let query = `SELECT * FROM issues`;
    const conditions: string[] = [];
    const values: string[] = [];

    if (type) {
      conditions.push(
        `type = $${values.length + 1}`
      );
      values.push(type);
    }

    if (status) {
      conditions.push(
        `status = $${values.length + 1}`
      );
      values.push(status);
    }

    if (conditions.length > 0) {
      query += ` WHERE ${conditions.join(
        " AND "
      )}`;
    }

    query += ` ORDER BY created_at ${
      sort === "oldest" ? "ASC" : "DESC"
    }`;

    const issuesResult = await pool.query(
      query,
      values
    );

    const issues = issuesResult.rows;

    const reporterIds = [
      ...new Set(
        issues.map((issue) => issue.reporter_id)
      ),
    ];

    if (reporterIds.length === 0) {
      return [];
    }

    const reporterQuery = `
    SELECT id, name, role
    FROM users
    WHERE id = ANY($1)
    `;

    const reportersResult = await pool.query(
      reporterQuery,
      [reporterIds]
    );

    const reporters = reportersResult.rows;

    const formattedIssues = issues.map(
      (issue) => {
        const reporter = reporters.find(
          (user) =>
            user.id === issue.reporter_id
        );

        return {
          id: issue.id,
          title: issue.title,
          description: issue.description,
          type: issue.type,
          status: issue.status,
          reporter,
          created_at: issue.created_at,
          updated_at: issue.updated_at,
        };
      }
    );

    return formattedIssues;
  };

export const getSingleIssueService =
  async (id: number) => {
    const issueResult = await pool.query(
      `
      SELECT * FROM issues
      WHERE id = $1
      `,
      [id]
    );

    const issue = issueResult.rows[0];

    if (!issue) {
      throw new Error("Issue not found");
    }

    const reporterResult = await pool.query(
      `
      SELECT id, name, role
      FROM users
      WHERE id = $1
      `,
      [issue.reporter_id]
    );

    return {
      id: issue.id,
      title: issue.title,
      description: issue.description,
      type: issue.type,
      status: issue.status,
      reporter: reporterResult.rows[0],
      created_at: issue.created_at,
      updated_at: issue.updated_at,
    };
  };

export const updateIssueService =
  async (
    issueId: number,
    payload: Partial<IIssue>,
    user: {
      id: number;
      role: string;
    }
  ) => {
    const issueResult = await pool.query(
      `
      SELECT * FROM issues
      WHERE id = $1
      `,
      [issueId]
    );

    const issue = issueResult.rows[0];

    if (!issue) {
      throw new Error("Issue not found");
    }

    if (
      user.role === "contributor"
    ) {
      if (issue.reporter_id !== user.id) {
        throw new Error(
          "You can only update your own issue"
        );
      }

      if (issue.status !== "open") {
        throw new Error(
          "You cannot update non-open issues"
        );
      }
    }

    const updatedTitle =
      payload.title || issue.title;

    const updatedDescription =
      payload.description ||
      issue.description;

    const updatedType =
      payload.type || issue.type;

    const updatedStatus =
      payload.status || issue.status;

    const updatedResult = await pool.query(
      `
      UPDATE issues
      SET
      title = $1,
      description = $2,
      type = $3,
      status = $4,
      updated_at = CURRENT_TIMESTAMP
      WHERE id = $5
      RETURNING *
      `,
      [
        updatedTitle,
        updatedDescription,
        updatedType,
        updatedStatus,
        issueId,
      ]
    );

    return updatedResult.rows[0];
  };

export const deleteIssueService =
  async (id: number) => {
    const issueResult = await pool.query(
      `
      SELECT * FROM issues
      WHERE id = $1
      `,
      [id]
    );

    const issue = issueResult.rows[0];

    if (!issue) {
      throw new Error("Issue not found");
    }

    await pool.query(
      `
      DELETE FROM issues
      WHERE id = $1
      `,
      [id]
    );
  };