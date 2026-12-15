// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { IndexJsonKey } from "./IndexJsonKey";


export class IndexKey extends $dara.Model {
  /**
   * @remarks
   * The alias.
   * 
   * @example
   * myAlias
   */
  alias?: string;
  /**
   * @remarks
   * Specifies whether the field is case-sensitive.
   * 
   * @example
   * true
   */
  caseSensitive?: boolean;
  /**
   * @remarks
   * Specifies whether the field contains Chinese characters.
   * 
   * @example
   * true
   */
  chn?: boolean;
  /**
   * @remarks
   * Specifies whether statistics collection is enabled.
   * 
   * @example
   * true
   */
  docValue?: boolean;
  /**
   * @remarks
   * The name of the embedding model used.
   * 
   * @example
   * sls-multilang-v3
   */
  embedding?: string;
  /**
   * @remarks
   * Specifies whether auto index is enabled for all text fields in the JSON object.
   * 
   * @example
   * true
   */
  indexAll?: boolean;
  /**
   * @remarks
   * json key
   * 
   * @example
   * {
   * 	"sub_field1": {
   * 		"alias": "",
   * 		"caseSensitive": false,
   * 		"chn": false,
   * 		"doc_value": true,
   * 		"token": [",", " ", "\"", "\""],
   * 		"type": "text"
   * 	},
   * 	"sub_field2": {
   * 		"alias": "",
   * 		"doc_value": true,
   * 		"type": "long"
   * 	}
   * }
   */
  jsonKeys?: { [key: string]: IndexJsonKey };
  /**
   * @remarks
   * The maximum depth.
   * 
   * @example
   * 10
   */
  maxDepth?: number;
  /**
   * @remarks
   * The delimiter.
   */
  token?: string[];
  /**
   * @remarks
   * The field type.
   * 
   * This parameter is required.
   * 
   * @example
   * text
   */
  type?: string;
  /**
   * @remarks
   * The vector index configuration.
   * 
   * @example
   * high_recall
   */
  vectorIndex?: string;
  static names(): { [key: string]: string } {
    return {
      alias: 'alias',
      caseSensitive: 'caseSensitive',
      chn: 'chn',
      docValue: 'doc_value',
      embedding: 'embedding',
      indexAll: 'index_all',
      jsonKeys: 'json_keys',
      maxDepth: 'max_depth',
      token: 'token',
      type: 'type',
      vectorIndex: 'vector_index',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      caseSensitive: 'boolean',
      chn: 'boolean',
      docValue: 'boolean',
      embedding: 'string',
      indexAll: 'boolean',
      jsonKeys: { 'type': 'map', 'keyType': 'string', 'valueType': IndexJsonKey },
      maxDepth: 'number',
      token: { 'type': 'array', 'itemType': 'string' },
      type: 'string',
      vectorIndex: 'string',
    };
  }

  validate() {
    if(this.jsonKeys) {
      $dara.Model.validateMap(this.jsonKeys);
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

