// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateMaterializedViewRequest extends $dara.Model {
  /**
   * @remarks
   * The aggregation interval for the results of the materialized view, in minutes.
   * 
   * @example
   * 10
   */
  aggIntervalMins?: number;
  /**
   * @remarks
   * Specifies whether to enable the materialized view.
   * 
   * @example
   * true
   */
  enable?: boolean;
  /**
   * @remarks
   * The original SQL query statement executed by the materialized view.
   * 
   * @example
   * * | select count(*) from log
   */
  originalSql?: string;
  /**
   * @remarks
   * The retention period, in days.
   * 
   * @example
   * 30
   */
  ttl?: number;
  static names(): { [key: string]: string } {
    return {
      aggIntervalMins: 'aggIntervalMins',
      enable: 'enable',
      originalSql: 'originalSql',
      ttl: 'ttl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aggIntervalMins: 'number',
      enable: 'boolean',
      originalSql: 'string',
      ttl: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

