// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateMaterializedViewRequest extends $dara.Model {
  /**
   * @remarks
   * The JSON request body. name is the name of the new view, and id is the recommendation identifier. You can specify lifeCycle in days, refreshIntervalMin in minutes, or refreshCron as a cron expression.
   * 
   * @example
   * {"name":"mv_sales_daily","id":"a7b1d9e0f43c25a8","lifeCycle":"30","refreshIntervalMin":"60"}
   */
  body?: string;
  /**
   * @remarks
   * The name of the schema to which the materialized view belongs.
   * 
   * @example
   * default
   */
  schema?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      schema: 'schema',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
      schema: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

