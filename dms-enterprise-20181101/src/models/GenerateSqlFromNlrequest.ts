// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GenerateSqlFromNLRequest extends $dara.Model {
  /**
   * @remarks
   * The database ID. You can call the [ListDatabases](https://help.aliyun.com/document_detail/141873.html) operation to obtain this ID.
   * 
   * The API operation uses the schema from this database to generate the SQL statement.
   * 
   * This parameter is required.
   * 
   * @example
   * 1***
   */
  dbId?: string;
  /**
   * @remarks
   * The SQL dialect. If unspecified, the system defaults to `MySQL` and generates a standard SQL statement.
   * 
   * @example
   * MySQL
   */
  dialect?: string;
  /**
   * @remarks
   * Supplementary business information to help the model better understand the question.
   * 
   * @example
   * state>0 indicates success
   */
  knowledge?: string;
  /**
   * @remarks
   * The processing level. The default value is `base`.
   * 
   * @example
   * base
   */
  level?: string;
  /**
   * @remarks
   * The Qwen series model to use.
   * 
   * @example
   * qwen-plus
   */
  model?: string;
  /**
   * @remarks
   * The natural language question to convert into an SQL statement.
   * 
   * This parameter is required.
   * 
   * @example
   * Query the number of user visits today
   */
  question?: string;
  /**
   * @remarks
   * The Alibaba Cloud account ID of the user who calls the operation.
   * 
   * @example
   * 21400447956867****
   */
  realLoginUserUid?: string;
  /**
   * @remarks
   * A comma-separated list of table names. If specified, the model uses only these tables to generate the SQL statement.
   * 
   * @example
   * users,orders
   */
  tableNames?: string;
  static names(): { [key: string]: string } {
    return {
      dbId: 'DbId',
      dialect: 'Dialect',
      knowledge: 'Knowledge',
      level: 'Level',
      model: 'Model',
      question: 'Question',
      realLoginUserUid: 'RealLoginUserUid',
      tableNames: 'TableNames',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbId: 'string',
      dialect: 'string',
      knowledge: 'string',
      level: 'string',
      model: 'string',
      question: 'string',
      realLoginUserUid: 'string',
      tableNames: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

