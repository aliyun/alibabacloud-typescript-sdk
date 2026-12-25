// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FixSqlByMetaAgentRequest extends $dara.Model {
  /**
   * @remarks
   * The database ID. You can call the [ListDatabases](https://help.aliyun.com/document_detail/141873.html) operation to obtain the database ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1***
   */
  dbId?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * unknown column col
   */
  error?: string;
  /**
   * @remarks
   * The name of the selected model. Only Qwen series models are supported.
   * 
   * @example
   * qwen-plus
   */
  model?: string;
  /**
   * @remarks
   * The remarks.
   * 
   * @example
   * What is the correct field?
   */
  query?: string;
  /**
   * @remarks
   * The SQL statement that contains errors.
   * 
   * This parameter is required.
   * 
   * @example
   * select * from table where col = 1
   */
  sql?: string;
  static names(): { [key: string]: string } {
    return {
      dbId: 'DbId',
      error: 'Error',
      model: 'Model',
      query: 'Query',
      sql: 'Sql',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbId: 'string',
      error: 'string',
      model: 'string',
      query: 'string',
      sql: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

