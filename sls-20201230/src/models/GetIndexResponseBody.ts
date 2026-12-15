// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { IndexKey } from "./IndexKey";


export class GetIndexResponseBodyLine extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the index is case-sensitive. Valid values:
   *   - true: The index is case-sensitive.
   *   - false: The index is not case-sensitive.
   * 
   * @example
   * false
   */
  caseSensitive?: boolean;
  /**
   * @remarks
   * Specifies whether the index contains Chinese characters. Valid values:
   * - true: The index contains Chinese characters.
   * - false: The index does not contain Chinese characters.
   * 
   * @example
   * false
   */
  chn?: boolean;
  /**
   * @remarks
   * The list of excluded fields. This parameter cannot be specified at the same time as include_keys.
   */
  excludeKeys?: string[];
  /**
   * @remarks
   * The list of included fields. This parameter cannot be specified at the same time as exclude_keys.
   */
  includeKeys?: string[];
  /**
   * @remarks
   * The list of delimiters.
   * 
   * This parameter is required.
   */
  token?: string[];
  static names(): { [key: string]: string } {
    return {
      caseSensitive: 'caseSensitive',
      chn: 'chn',
      excludeKeys: 'exclude_keys',
      includeKeys: 'include_keys',
      token: 'token',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caseSensitive: 'boolean',
      chn: 'boolean',
      excludeKeys: { 'type': 'array', 'itemType': 'string' },
      includeKeys: { 'type': 'array', 'itemType': 'string' },
      token: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.excludeKeys)) {
      $dara.Model.validateArray(this.excludeKeys);
    }
    if(Array.isArray(this.includeKeys)) {
      $dara.Model.validateArray(this.includeKeys);
    }
    if(Array.isArray(this.token)) {
      $dara.Model.validateArray(this.token);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetIndexResponseBody extends $dara.Model {
  /**
   * @remarks
   * The index type.
   * 
   * @example
   * v2
   */
  indexMode?: string;
  /**
   * @remarks
   * The field index configurations. The key is the field name, and the value is the index configuration.
   * 
   * @example
   * {"key1":{"alias":"test"}}
   */
  keys?: { [key: string]: IndexKey };
  /**
   * @remarks
   * The last time when the index was updated. The value is a UNIX timestamp representing the number of seconds that have elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * @example
   * 1524155379
   */
  lastModifyTime?: number;
  /**
   * @remarks
   * The full-text index configurations.
   */
  line?: GetIndexResponseBodyLine;
  /**
   * @remarks
   * Specifies whether LogReduce is enabled.
   * 
   * @example
   * false
   */
  logReduce?: boolean;
  /**
   * @remarks
   * The blacklist of fields filtered out by LogReduce. This parameter takes effect only when LogReduce is enabled.
   */
  logReduceBlackList?: string[];
  /**
   * @remarks
   * The whitelist of fields filtered by LogReduce. This parameter takes effect only when LogReduce is enabled.
   */
  logReduceWhiteList?: string[];
  /**
   * @remarks
   * The default maximum length of a field value in Simple Log Service is 2,048 bytes, which is 2 KB. To modify the maximum length of a field value, you can set the maximum length of a statistical field (text). Valid values: 64 to 16384. Unit: bytes.
   * 
   * @example
   * 2048
   */
  maxTextLen?: number;
  /**
   * @remarks
   * The storage type. The value is fixed as pg.
   * 
   * @example
   * pg
   */
  storage?: string;
  /**
   * @remarks
   * The lifecycle of the index file. Valid values: 7, 30, and 90. Unit: days.
   * 
   * This parameter is required.
   * 
   * @example
   * 30
   */
  ttl?: number;
  static names(): { [key: string]: string } {
    return {
      indexMode: 'index_mode',
      keys: 'keys',
      lastModifyTime: 'lastModifyTime',
      line: 'line',
      logReduce: 'log_reduce',
      logReduceBlackList: 'log_reduce_black_list',
      logReduceWhiteList: 'log_reduce_white_list',
      maxTextLen: 'max_text_len',
      storage: 'storage',
      ttl: 'ttl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      indexMode: 'string',
      keys: { 'type': 'map', 'keyType': 'string', 'valueType': IndexKey },
      lastModifyTime: 'number',
      line: GetIndexResponseBodyLine,
      logReduce: 'boolean',
      logReduceBlackList: { 'type': 'array', 'itemType': 'string' },
      logReduceWhiteList: { 'type': 'array', 'itemType': 'string' },
      maxTextLen: 'number',
      storage: 'string',
      ttl: 'number',
    };
  }

  validate() {
    if(this.keys) {
      $dara.Model.validateMap(this.keys);
    }
    if(this.line && typeof (this.line as any).validate === 'function') {
      (this.line as any).validate();
    }
    if(Array.isArray(this.logReduceBlackList)) {
      $dara.Model.validateArray(this.logReduceBlackList);
    }
    if(Array.isArray(this.logReduceWhiteList)) {
      $dara.Model.validateArray(this.logReduceWhiteList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

