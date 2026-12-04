// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { IndexKey } from "./IndexKey";


export class GetDatasetResponseBody extends $dara.Model {
  /**
   * @remarks
   * The name of the agent space.
   * 
   * @example
   * sop-agent
   */
  agentSpace?: string;
  /**
   * @remarks
   * The time when the resource was created in RFC 3339 format.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mm:ssZ
   * 
   * @example
   * 2026-06-15T10:30:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The name of the dataset.
   * 
   * @example
   * product_faq_dataset
   */
  datasetName?: string;
  /**
   * @remarks
   * The description of the dataset.
   * 
   * @example
   * Product FAQ dataset for semantic search
   */
  description?: string;
  /**
   * @remarks
   * Indicates whether the dataset is added to favorites.
   * 
   * @example
   * true
   */
  isFavorite?: boolean;
  /**
   * @remarks
   * The labels of the dataset.
   * 
   * @example
   * {
   * 	"Agent": ["Member Marketing"]
   * }
   */
  labels?: { [key: string]: string[] };
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * D17DE39E-6C62-50E3-9EB7-FDE41BB0D43D
   */
  requestId?: string;
  /**
   * @remarks
   * The table schema of the dataset.
   * 
   * @example
   * {
   * 	"field1": {
   * 		"chn": false,
   * 		"embedding": null,
   * 		"jsonKeys": {
   * 			"test": {
   * 				"chn": true,
   * 				"type": "text"
   * 			}
   * 		},
   * 		"type": "json"
   * 	}
   * }
   */
  schema?: { [key: string]: IndexKey };
  /**
   * @remarks
   * The data retention period in days.
   * 
   * @example
   * 7
   */
  ttlDays?: number;
  /**
   * @remarks
   * The time when the resource was last updated in RFC 3339 format.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mm:ssZ
   * 
   * @example
   * 2026-06-15T11:20:00Z
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      agentSpace: 'agentSpace',
      createTime: 'createTime',
      datasetName: 'datasetName',
      description: 'description',
      isFavorite: 'isFavorite',
      labels: 'labels',
      regionId: 'regionId',
      requestId: 'requestId',
      schema: 'schema',
      ttlDays: 'ttlDays',
      updateTime: 'updateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentSpace: 'string',
      createTime: 'string',
      datasetName: 'string',
      description: 'string',
      isFavorite: 'boolean',
      labels: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': 'string' } },
      regionId: 'string',
      requestId: 'string',
      schema: { 'type': 'map', 'keyType': 'string', 'valueType': IndexKey },
      ttlDays: 'number',
      updateTime: 'string',
    };
  }

  validate() {
    if(this.labels) {
      $dara.Model.validateMap(this.labels);
    }
    if(this.schema) {
      $dara.Model.validateMap(this.schema);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

