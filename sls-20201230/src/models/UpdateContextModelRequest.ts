// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateContextModelRequest extends $dara.Model {
  /**
   * @remarks
   * The model description. If this field is not passed, the original value is retained.
   * 
   * @example
   * End-to-end coverage from order creation to payment
   */
  description?: string;
  /**
   * @remarks
   * The display name. The maximum length is 256 characters, and Chinese characters are supported. **If this field is not passed, the original value is retained**. If an empty string is explicitly passed, the field is cleared.
   * 
   * @example
   * Order analysis model
   */
  displayName?: string;
  /**
   * @remarks
   * The referenced sources. The keys are project names, so the same project does not appear repeatedly. The values are arrays of selected Logstore names under the project. The structure is exactly the same as that used during creation: `["*"]` indicates all Logstores under the project. Otherwise, it is a list of exact Logstore names. Empty arrays `[]`, mixing `["*"]` with specific names, and names containing `*` are all rejected with a 400 error. **If this field is not passed, the original value is retained** because this operation is a partial update and only modifies the passed fields. **Unlike creation, passing an empty object `{}` is rejected with a 400 error**. To unbind all sources, delete the model and recreate it. Effective time: After a project or Logstore is **added**, the content is usually updated within a few seconds. After a project or Logstore is **removed**, the previously synchronized elements are retained for a period of time and cleaned up by automatic periodic synchronization. During this period, they can still be queried.
   * 
   * @example
   * {"cn-hangzhou-app-logs": ["*"], "cn-hangzhou-order-logs": ["accesslog", "errorlog"]}
   */
  sources?: { [key: string]: string[] };
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      displayName: 'displayName',
      sources: 'sources',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      displayName: 'string',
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

