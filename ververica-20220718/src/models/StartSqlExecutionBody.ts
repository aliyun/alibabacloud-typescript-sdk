// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StartSqlExecutionBody extends $dara.Model {
  /**
   * @remarks
   * The execution description.
   * 
   * @example
   * Order data query
   */
  description?: string;
  /**
   * @remarks
   * The ID of the associated query script. This is a required parameter that provides execution environment configurations, such as Session Cluster and Flink configurations, and serves as the parentResourceId for deduplication.
   * 
   * @example
   * sql-f-abc123xyz
   */
  sqlFileId?: string;
  /**
   * @remarks
   * The content of the SQL script to execute.
   * 
   * @example
   * SELECT * FROM orders;
   */
  sqlScript?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      sqlFileId: 'sqlFileId',
      sqlScript: 'sqlScript',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      sqlFileId: 'string',
      sqlScript: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

