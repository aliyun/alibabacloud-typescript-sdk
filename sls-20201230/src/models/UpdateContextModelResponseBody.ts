// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateContextModelResponseBody extends $dara.Model {
  /**
   * @remarks
   * The updated model description. The maximum length is 1,024 characters. If the description field is not passed in this request, the original value is returned. If the field is cleared, an empty string "" is returned.
   * 
   * @example
   * End-to-end coverage from order creation to payment
   */
  description?: string;
  /**
   * @remarks
   * The updated display name. If the displayName field is not passed in this request, the original value is returned. If the field is not set, an empty string "" is returned.
   * 
   * @example
   * Order analysis model
   */
  displayName?: string;
  /**
   * @remarks
   * The identifier of the context model, which is the same as the name in the request path. The identifier is unique under the same Alibaba Cloud account and cannot be modified after creation.
   * 
   * @example
   * orders
   */
  name?: string;
  /**
   * @remarks
   * The updated sources referenced by the model. The structure is the same as that in the request. If the sources field is not passed in this request, the original value is returned. If no sources are referenced, an empty object `{}` is returned.
   * 
   * @example
   * {"cn-hangzhou-app-logs": ["*"], "cn-hangzhou-order-logs": ["accesslog", "errorlog"]}
   */
  sources?: { [key: string]: string[] };
  /**
   * @remarks
   * The time when the model was last updated. The time is in RFC 3339 UTC format, such as 2026-07-09T05:33:37Z. This field is updated after the display name, description, or sources are modified.
   * 
   * @example
   * 2026-07-09T05:33:37Z
   */
  updatedAt?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      displayName: 'displayName',
      name: 'name',
      sources: 'sources',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

