// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { IndexKey } from "./IndexKey";


export class IndexLine extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable automatic index discovery. After this feature is enabled, fields without indexes in logs are automatically discovered and added to auto_text_keys (automatically discovered indexed fields). The automatically discovered indexed fields are of the text type, have the statistical analysis feature enabled, and inherit the case sensitivity and token configurations from the full-text index.
   * 
   * @example
   * false
   */
  autoKeyDetect?: boolean;
  /**
   * @remarks
   * The automatically discovered indexed fields. The automatically discovered indexed fields are of the text type, have the statistical analysis feature enabled, and inherit the case sensitivity and token configurations from the full-text index. After automatic index discovery is disabled, the previously discovered indexes are retained unless this field is explicitly cleared.
   */
  autoTextKeys?: string[];
  /**
   * @remarks
   * Specifies whether the index is case-sensitive. Default value: false.
   * 
   * @example
   * true
   */
  caseSensitive?: boolean;
  /**
   * @remarks
   * Specifies whether logs contain Chinese characters. Default value: false. After this feature is enabled, the write performance may decrease.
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
   * The list of tokens. You can configure a token to specify the tokenization method for the field.
   * 
   * This parameter is required.
   */
  token?: string[];
  static names(): { [key: string]: string } {
    return {
      autoKeyDetect: 'auto_key_detect',
      autoTextKeys: 'auto_text_keys',
      caseSensitive: 'caseSensitive',
      chn: 'chn',
      excludeKeys: 'exclude_keys',
      includeKeys: 'include_keys',
      token: 'token',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoKeyDetect: 'boolean',
      autoTextKeys: { 'type': 'array', 'itemType': 'string' },
      caseSensitive: 'boolean',
      chn: 'boolean',
      excludeKeys: { 'type': 'array', 'itemType': 'string' },
      includeKeys: { 'type': 'array', 'itemType': 'string' },
      token: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.autoTextKeys)) {
      $dara.Model.validateArray(this.autoTextKeys);
    }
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

export class Index extends $dara.Model {
  /**
   * @remarks
   * The field index configuration. The key is the field name, and the value is the field index configuration. At least one of the full-text index, field index, or scan index must be specified. Field index example:
   * ```
   * {
   *     "region": {
   *       "doc_value": true,
   *       "alias": "",
   *       "type": "text",
   *       "caseSensitive": false,
   *       "chn": false,
   *       "token": [","," ","\"","\"",";","=","(",")","[","]","{","}","?","@","<","&","/",":","\n","\t","\r"]
   *     },
   *     "end_time": {
   *       "doc_value": true,
   *       "alias": "",
   *       "type": "long"
   *     },
   *     "request_time": {
   *       "doc_value": true,
   *       "alias": "",
   *       "type": "double"
   *     }
   *   }
   * ```
   * 
   * @example
   * {
   *     "region": {
   *       "doc_value": true,
   *       "alias": "",
   *       "type": "text",
   *       "caseSensitive": false,
   *       "chn": false,
   *       "token": [","," ","\"","\"",";","=","(",")","[","]","{","}","?","@","<","&","/",":","\n","\t","\r"]
   *     },
   *     "end_time": {
   *       "doc_value": true,
   *       "alias": "",
   *       "type": "long"
   *     },
   *     "request_time": {
   *       "doc_value": true,
   *       "alias": "",
   *       "type": "double"
   *     }
   *   }
   */
  keys?: { [key: string]: IndexKey };
  /**
   * @remarks
   * The full-text index configuration. At least one of the full-text index, field index, or scan index must be specified. Full-text index example:
   * ```
   * {
   *     "chn": false,
   *     "caseSensitive": false,
   *     "token":[","," ","\"","\"",";","=","(",")","[","]","{","}","?","@","<","&","/",":","\n","\t","\r"]
   * }
   * ```
   * 
   * @example
   * {
   *     "chn": false,
   *     "caseSensitive": false,
   *     "token":[","," ","\"","\"",";","=","(",")","[","]","{","}","?","@","<","&","/",":","\n","\t","\r"]
   * }
   */
  line?: IndexLine;
  /**
   * @remarks
   * Specifies whether to enable LogReduce. After this feature is enabled, at most one of the whitelist and blacklist takes effect. Valid values:
   * - true: enables LogReduce.
   * - false: disables LogReduce. This is the default value.
   * 
   * @example
   * true
   */
  logReduce?: boolean;
  /**
   * @remarks
   * The blacklist for filtering LogReduce fields. This parameter takes effect only when LogReduce is enabled.
   */
  logReduceBlackList?: string[];
  /**
   * @remarks
   * The whitelist for filtering LogReduce fields. This parameter takes effect only when LogReduce is enabled.
   */
  logReduceWhiteList?: string[];
  /**
   * @remarks
   * By default, the maximum length of a field value in Simple Log Service is 2,048 bytes (2 KB). To modify the maximum length of a field value, you can set the maximum length of a text field for analytics. Valid values: 64 to 16384. Unit: bytes.
   * 
   * @example
   * 2048
   */
  maxTextLen?: number;
  /**
   * @remarks
   * Specifies whether to enable the scan index. At least one of the full-text index, field index, or scan index must be specified.
   * 
   * @example
   * false
   */
  scanIndex?: boolean;
  static names(): { [key: string]: string } {
    return {
      keys: 'keys',
      line: 'line',
      logReduce: 'log_reduce',
      logReduceBlackList: 'log_reduce_black_list',
      logReduceWhiteList: 'log_reduce_white_list',
      maxTextLen: 'max_text_len',
      scanIndex: 'scan_index',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keys: { 'type': 'map', 'keyType': 'string', 'valueType': IndexKey },
      line: IndexLine,
      logReduce: 'boolean',
      logReduceBlackList: { 'type': 'array', 'itemType': 'string' },
      logReduceWhiteList: { 'type': 'array', 'itemType': 'string' },
      maxTextLen: 'number',
      scanIndex: 'boolean',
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

