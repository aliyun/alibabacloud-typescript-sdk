// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateContextModelRequest extends $dara.Model {
  /**
   * @remarks
   * The model description, which is used for explanatory text. For short titles displayed in the UI, use `displayName`.
   * 
   * @example
   * End-to-end coverage from order creation to payment
   */
  description?: string;
  /**
   * @remarks
   * The display name, which serves as a short title for UI display. It can contain Chinese characters, spaces, and punctuation marks, with a maximum length of 256 characters (counted by characters, not bytes). If this parameter is not specified or is left empty, it indicates that the display name is not set. In this case, the API returns an empty string `""` (it is not backfilled as `name`). For display purposes, it can fall back to `displayName || name`.
   * 
   * @example
   * Order analysis model
   */
  displayName?: string;
  /**
   * @remarks
   * The identifier of the context model. It supports only uppercase and lowercase letters, digits, underscores (_), and hyphens (-), and cannot exceed 64 characters in length. It must be unique within the same Alibaba Cloud account and cannot be modified after creation. All other context model API operations use this name to locate the resource.
   * 
   * This parameter is required.
   * 
   * @example
   * orders
   */
  name?: string;
  /**
   * @remarks
   * The referenced sources. The key is the project name (so the same project does not appear repeatedly), and the value is an array of selected Logstore names under the project. `["*"]` indicates all Logstores under the project. Otherwise, it is an exact list of Logstore names. Note: An empty array `[]` is rejected (400). To select all, you must explicitly specify `["*"]` to prevent an accidentally passed empty set from being expanded to all Logstores. `["*"]` cannot be mixed with specific Logstore names (400). Wildcard or prefix matching is not supported. Names containing `*` are rejected (400). If this field is not specified, no sources are referenced.
   * 
   * @example
   * {"cn-hangzhou-app-logs": ["*"], "cn-hangzhou-order-logs": ["accesslog", "errorlog"]}
   */
  sources?: { [key: string]: string[] };
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      displayName: 'displayName',
      name: 'name',
      sources: 'sources',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      displayName: 'string',
      name: 'string',
      sources: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': 'string' } },
    };
  }

  validate() {
    if(this.sources) {
      $dara.Model.validateMap(this.sources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

