// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAndAttachPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the attachment points.
   * 
   * This parameter is required.
   */
  attachResourceIds?: string[];
  /**
   * @remarks
   * The types of attachment points supported by the policy. Valid values:
   * - HttpApi: HTTP API.
   * - Operation: Operation of an HTTP API.
   * - GatewayRoute: Gateway route.
   * - GatewayService: Gateway service.
   * - GatewayServicePort: Gateway service port.
   * - Domain: Gateway domain name.
   * - Gateway: Gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * HttpApi
   */
  attachResourceType?: string;
  /**
   * @remarks
   * The configuration information. The value is a JSON string.
   * 
   * This parameter is required.
   * 
   * @example
   * {\"enable\":false}
   */
  config?: string;
  /**
   * @remarks
   * The description of the policy.
   * 
   * @example
   * This is a policy description
   */
  description?: string;
  /**
   * @remarks
   * The ID of the environment to which the attachment point belongs.
   * 
   * @example
   * env-cq2avtllhtgja4dk5djg
   * 
   * @deprecated
   */
  environmentId?: string;
  /**
   * @remarks
   * The ID of the gateway to which the attachment point belongs.
   * 
   * @example
   * gw-cq2avtllhtgja4dk5djg
   */
  gatewayId?: string;
  /**
   * @remarks
   * The name of the policy.
   * 
   * @example
   * test
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      attachResourceIds: 'attachResourceIds',
      attachResourceType: 'attachResourceType',
      config: 'config',
      description: 'description',
      environmentId: 'environmentId',
      gatewayId: 'gatewayId',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attachResourceIds: { 'type': 'array', 'itemType': 'string' },
      attachResourceType: 'string',
      config: 'string',
      description: 'string',
      environmentId: 'string',
      gatewayId: 'string',
      name: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.attachResourceIds)) {
      $dara.Model.validateArray(this.attachResourceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

