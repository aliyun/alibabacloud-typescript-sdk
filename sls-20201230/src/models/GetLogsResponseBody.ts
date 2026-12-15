// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLogsResponseBodyMetaPhraseQueryInfo extends $dara.Model {
  /**
   * @remarks
   * The starting offset after index filtering for the current scan results.
   * 
   * @example
   * 0
   */
  beginOffset?: number;
  /**
   * @remarks
   * The ending offset after index filtering for the current scan results.
   * 
   * @example
   * 0
   */
  endOffset?: number;
  /**
   * @remarks
   * The end time after index filtering for the current scan results.
   * 
   * The time is in the UNIX timestamp format, in milliseconds. It indicates the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * @example
   * 1760530000000
   */
  endTime?: number;
  /**
   * @remarks
   * Indicates whether all logs have been scanned.
   * 
   * @example
   * true
   */
  scanAll?: boolean;
  static names(): { [key: string]: string } {
    return {
      beginOffset: 'beginOffset',
      endOffset: 'endOffset',
      endTime: 'endTime',
      scanAll: 'scanAll',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beginOffset: 'number',
      endOffset: 'number',
      endTime: 'number',
      scanAll: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetLogsResponseBodyMeta extends $dara.Model {
  /**
   * @remarks
   * The SQL part after the vertical bar (|) in the query statement.
   * 
   * @example
   * select *
   */
  aggQuery?: string;
  /**
   * @remarks
   * The meta.columnTypes field provides a mapping from column names to data types (string, long, double, or json).
   */
  columnTypes?: string[];
  /**
   * @remarks
   * The number of log lines returned by this query request.
   * 
   * @example
   * 6
   */
  count?: number;
  /**
   * @remarks
   * The number of CPU cores used.
   * 
   * @example
   * 3
   */
  cpuCores?: number;
  /**
   * @remarks
   * The core-hours consumed by Dedicated SQL.
   * 
   * @example
   * 0.002
   */
  cpuSec?: number;
  /**
   * @remarks
   * The time consumed by this query, in milliseconds.
   * 
   * @example
   * 5
   */
  elapsedMillisecond?: number;
  /**
   * @remarks
   * Indicates whether the query is an SQL query.
   * 
   * @example
   * false
   */
  hasSQL?: boolean;
  /**
   * @remarks
   * The highlighted content.
   * 
   * @example
   * [{"remote_addr":"<em>198.51.XXX.XXX</em>","request_method":"<em>GET</em>","status":"<em>500</em>"}]
   */
  highlights?: { [key: string]: any }[];
  /**
   * @remarks
   * Specifies whether to enable nanosecond-level ordering.
   * 
   * @example
   * true
   */
  isAccurate?: boolean;
  /**
   * @remarks
   * The list of result column names.
   */
  keys?: string[];
  /**
   * @remarks
   * The limit on the number of entries. This parameter is returned if the SQL statement does not contain a LIMIT clause.
   * 
   * @example
   * 100
   */
  limited?: number;
  /**
   * @remarks
   * The query mode enumeration. Valid values:
   * 0: Standard query (including SQL)
   * 1: Phrase query
   * 2: SCAN
   * 3: SCAN SQL
   * 
   * @example
   * 0
   */
  mode?: number;
  /**
   * @remarks
   * The phrase query information.
   */
  phraseQueryInfo?: GetLogsResponseBodyMetaPhraseQueryInfo;
  /**
   * @remarks
   * The volume of logs processed in the query.
   * 
   * @example
   * 10000
   */
  processedBytes?: number;
  /**
   * @remarks
   * The number of rows processed in this query.
   * 
   * @example
   * 10000
   */
  processedRows?: number;
  /**
   * @remarks
   * Indicates whether the query results are complete.
   * 
   * @example
   * Complete
   */
  progress?: string;
  /**
   * @remarks
   * The amount of scanned data returned during a scan, in bytes.
   * 
   * @example
   * 1024
   */
  scanBytes?: number;
  /**
   * @remarks
   * The observable data type.
   * 
   * @example
   * None
   */
  telementryType?: string;
  /**
   * @remarks
   * The type and aggregation information of the columns.
   */
  terms?: { [key: string]: any }[];
  /**
   * @remarks
   * The part before the vertical bar (|) in the query statement.
   * 
   * @example
   * status: 200 and request_method: GET
   */
  whereQuery?: string;
  static names(): { [key: string]: string } {
    return {
      aggQuery: 'aggQuery',
      columnTypes: 'columnTypes',
      count: 'count',
      cpuCores: 'cpuCores',
      cpuSec: 'cpuSec',
      elapsedMillisecond: 'elapsedMillisecond',
      hasSQL: 'hasSQL',
      highlights: 'highlights',
      isAccurate: 'isAccurate',
      keys: 'keys',
      limited: 'limited',
      mode: 'mode',
      phraseQueryInfo: 'phraseQueryInfo',
      processedBytes: 'processedBytes',
      processedRows: 'processedRows',
      progress: 'progress',
      scanBytes: 'scanBytes',
      telementryType: 'telementryType',
      terms: 'terms',
      whereQuery: 'whereQuery',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aggQuery: 'string',
      columnTypes: { 'type': 'array', 'itemType': 'string' },
      count: 'number',
      cpuCores: 'number',
      cpuSec: 'number',
      elapsedMillisecond: 'number',
      hasSQL: 'boolean',
      highlights: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      isAccurate: 'boolean',
      keys: { 'type': 'array', 'itemType': 'string' },
      limited: 'number',
      mode: 'number',
      phraseQueryInfo: GetLogsResponseBodyMetaPhraseQueryInfo,
      processedBytes: 'number',
      processedRows: 'number',
      progress: 'string',
      scanBytes: 'number',
      telementryType: 'string',
      terms: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      whereQuery: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.columnTypes)) {
      $dara.Model.validateArray(this.columnTypes);
    }
    if(Array.isArray(this.highlights)) {
      $dara.Model.validateArray(this.highlights);
    }
    if(Array.isArray(this.keys)) {
      $dara.Model.validateArray(this.keys);
    }
    if(this.phraseQueryInfo && typeof (this.phraseQueryInfo as any).validate === 'function') {
      (this.phraseQueryInfo as any).validate();
    }
    if(Array.isArray(this.terms)) {
      $dara.Model.validateArray(this.terms);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetLogsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   * 
   * @example
   * [{
   * 	"remote_addr": "198.51.XXX.XXX",
   * 	"status": "500",
   * 	"request_method": "GET",
   * 	"request_uri": "/api/v1/users",
   * 	"__source__": "192.168.1.1",
   * 	"__time__": "1649902984",
   * 	"__tag__:__hostname__": "web-server-01"
   * }]
   */
  data?: { [key: string]: string }[];
  /**
   * @remarks
   * The metadata.
   */
  meta?: GetLogsResponseBodyMeta;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      meta: 'meta',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'string' } },
      meta: GetLogsResponseBodyMeta,
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    if(this.meta && typeof (this.meta as any).validate === 'function') {
      (this.meta as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

