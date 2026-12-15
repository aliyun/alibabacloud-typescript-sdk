// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetProjectLogsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to use Dedicated SQL. For more information, see [Enable Dedicated SQL](https://help.aliyun.com/document_detail/223777.html).
   * 
   * - true: Dedicated SQL is used.
   * - false (default): Standard SQL is used.
   * 
   * In addition to configuring Dedicated SQL by using the powerSql parameter settings, you can also use the **query** parameter.
   * 
   * @example
   * false
   */
  powerSql?: boolean;
  /**
   * @remarks
   * The standard SQL statement. For example, if the Logstore is named nginx-moni, you can query the number of visits between 2022-03-01 10:41:40 and 2022-03-01 10:56:40.
   * 
   * This parameter is required.
   * 
   * @example
   * SELECT COUNT(*) as pv FROM nginx-moni where __time__ > 1646102500 and __time__ < 1646103400
   */
  query?: string;
  static names(): { [key: string]: string } {
    return {
      powerSql: 'powerSql',
      query: 'query',
    };
  }

  static types(): { [key: string]: any } {
    return {
      powerSql: 'boolean',
      query: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

