// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GenerateSqlFromNLResponseBodyDataKnowledgeReferences extends $dara.Model {
  /**
   * @remarks
   * The content of the knowledge item.
   * 
   * @example
   * {\"Status\": \"OK\"}
   */
  content?: string;
  /**
   * @remarks
   * The status of the knowledge item. Valid values include `to_complete`, `to_review`, `to_verify`, and `verified`.
   * 
   * @example
   * verified
   */
  level?: string;
  /**
   * @remarks
   * The name of the knowledge item.
   * 
   * @example
   * sample_tbl
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      level: 'Level',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      level: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GenerateSqlFromNLResponseBodyDataSimilarSql extends $dara.Model {
  /**
   * @remarks
   * The natural language question.
   * 
   * @example
   * How many visits does instance xxx have?
   */
  question?: string;
  /**
   * @remarks
   * The confidence score for the generated SQL statement, ranging from 0 to 1. A higher score indicates greater confidence.
   * 
   * @example
   * 0.52
   */
  score?: string;
  /**
   * @remarks
   * A similar SQL statement.
   * 
   * @example
   * SELECT * WHERE ResourceType = \"ACS::ECS::Instance\" AND ResourceGroupId != \"rg-xxx\"
   */
  sql?: string;
  /**
   * @remarks
   * The thought process used to generate the SQL statement.
   * 
   * @example
   * Metric: The user asked about the xx metric. Based on the context, xxx needs to be calculated. Dimension (filter condition): The user\"s question mentions the xx condition. Based on the context, the core dimension is xxx. In conclusion, the xxx table and the xxx columns are required. Among the columns, xxx is selected as the projection, xxx is used as the filter condition, and xxx is used as the grouping condition.
   */
  thought?: string;
  static names(): { [key: string]: string } {
    return {
      question: 'Question',
      score: 'Score',
      sql: 'Sql',
      thought: 'Thought',
    };
  }

  static types(): { [key: string]: any } {
    return {
      question: 'string',
      score: 'string',
      sql: 'string',
      thought: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GenerateSqlFromNLResponseBodyDataTables extends $dara.Model {
  /**
   * @remarks
   * The name of the table.
   * 
   * @example
   * ins_1.db1.table1
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      tableName: 'TableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tableName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GenerateSqlFromNLResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * A list of knowledge items referenced during SQL generation.
   */
  knowledgeReferences?: GenerateSqlFromNLResponseBodyDataKnowledgeReferences[];
  /**
   * @remarks
   * The natural language question provided as input.
   * 
   * @example
   * Query the number of user visits today
   */
  question?: string;
  /**
   * @remarks
   * A list of similar SQL statements.
   */
  similarSql?: GenerateSqlFromNLResponseBodyDataSimilarSql[];
  /**
   * @remarks
   * The generated SQL statement.
   * 
   * @example
   * SELECT * FROM table WHERE condition;
   */
  sql?: string;
  /**
   * @remarks
   * A list of tables used to generate the SQL statement.
   */
  tables?: GenerateSqlFromNLResponseBodyDataTables[];
  /**
   * @remarks
   * The thought process used to generate the SQL statement.
   * 
   * @example
   * The SQL statement was generated based on the analysis of the user’s question and the provided knowledge.
   */
  thought?: string;
  static names(): { [key: string]: string } {
    return {
      knowledgeReferences: 'KnowledgeReferences',
      question: 'Question',
      similarSql: 'SimilarSql',
      sql: 'Sql',
      tables: 'Tables',
      thought: 'Thought',
    };
  }

  static types(): { [key: string]: any } {
    return {
      knowledgeReferences: { 'type': 'array', 'itemType': GenerateSqlFromNLResponseBodyDataKnowledgeReferences },
      question: 'string',
      similarSql: { 'type': 'array', 'itemType': GenerateSqlFromNLResponseBodyDataSimilarSql },
      sql: 'string',
      tables: { 'type': 'array', 'itemType': GenerateSqlFromNLResponseBodyDataTables },
      thought: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.knowledgeReferences)) {
      $dara.Model.validateArray(this.knowledgeReferences);
    }
    if(Array.isArray(this.similarSql)) {
      $dara.Model.validateArray(this.similarSql);
    }
    if(Array.isArray(this.tables)) {
      $dara.Model.validateArray(this.tables);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GenerateSqlFromNLResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: GenerateSqlFromNLResponseBodyData;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * UnknownError
   */
  errorMessage?: string;
  /**
   * @remarks
   * The request ID. You can use this ID to locate logs and troubleshoot issues.
   * 
   * @example
   * 0C1CB646-1DE4-4AD0-B4A4-7D47DD52E931
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful.
   * 
   * - **true**: The request was successful.
   * 
   * - **false**: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GenerateSqlFromNLResponseBodyData,
      errorCode: 'string',
      errorMessage: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

