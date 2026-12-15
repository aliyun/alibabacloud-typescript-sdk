// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateMaterializedViewRequest extends $dara.Model {
  /**
   * @remarks
   * The aggregation interval for the results of the materialized view.
   * 
   * @example
   * 10
   */
  aggIntervalMins?: number;
  /**
   * @remarks
   * The name of the Logstore.
   * 
   * @example
   * test-logstore
   */
  logstore?: string;
  /**
   * @remarks
   * The name of the materialized view.
   * 
   * @example
   * test
   */
  name?: string;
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
   * The number of shards.
   * 
   * @example
   * 4
   */
  shardCount?: number;
  /**
   * @remarks
   * The start time.
   * 
   * The value is a UNIX timestamp in seconds, which represents the number of seconds that have elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * @example
   * 1760530000
   */
  startTime?: number;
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
      logstore: 'logstore',
      name: 'name',
      originalSql: 'originalSql',
      shardCount: 'shardCount',
      startTime: 'startTime',
      ttl: 'ttl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aggIntervalMins: 'number',
      logstore: 'string',
      name: 'string',
      originalSql: 'string',
      shardCount: 'number',
      startTime: 'number',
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

