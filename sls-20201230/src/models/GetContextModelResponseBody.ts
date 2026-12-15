// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetContextModelResponseBody extends $dara.Model {
  /**
   * @remarks
   * The time when the model was created. The time is in RFC 3339 UTC format, such as 2026-07-09T05:33:37Z.
   * 
   * @example
   * 2026-07-09T05:33:37Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The description of the model. The maximum length is 1,024 characters. If no description is provided during creation or update, an empty string "" is returned.
   * 
   * @example
   * End-to-end coverage from order creation to payment
   */
  description?: string;
  /**
   * @remarks
   * The display name. If not set, an empty string "" is returned and the name field is not used as a fallback. When displaying the name, use the displayName || name fallback logic.
   * 
   * @example
   * Order analysis model
   */
  displayName?: string;
  /**
   * @remarks
   * The identifier of the context model. It is the same as the name in the request path. It is unique under the same Alibaba Cloud account and cannot be modified after creation.
   * 
   * @example
   * orders
   */
  name?: string;
  /**
   * @remarks
   * The referenced sources. The keys are project names, and the values are lists of selected Logstores under each project, which is consistent with the structure submitted during creation. ["*"] indicates all Logstores under the project. Otherwise, it is a list of exact Logstore names. If no sources are referenced, an empty object {} is returned.
   * 
   * @example
   * {"cn-hangzhou-app-logs": ["*"], "cn-hangzhou-order-logs": ["accesslog", "errorlog"]}
   */
  sources?: { [key: string]: string[] };
  /**
   * @remarks
   * The time when the model was last updated. The time is in RFC 3339 UTC format, such as 2026-07-09T05:33:37Z. It is updated after the display name, description, or sources are modified.
   * 
   * @example
   * 2026-07-09T05:33:37Z
   */
  updatedAt?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      description: 'description',
      displayName: 'displayName',
      name: 'name',
      sources: 'sources',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'string',
      description: 'string',
      displayName: 'string',
      name: 'string',
      sources: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': 'string' } },
      updatedAt: 'string',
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

