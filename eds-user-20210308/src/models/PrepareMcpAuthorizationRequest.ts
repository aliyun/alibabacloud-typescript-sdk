// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PrepareMcpAuthorizationRequestResource extends $dara.Model {
  /**
   * @remarks
   * The resource ID, which is the cloud desktop pool ID.
   * 
   * This parameter is required.
   * 
   * @example
   * dg-2i8qxpv6t1a03****
   */
  resourceId?: string;
  /**
   * @remarks
   * The resource type. Currently, only DESKTOP_GROUP is supported.
   * 
   * This parameter is required.
   * 
   * @example
   * DESKTOP_GROUP
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      resourceId: 'ResourceId',
      resourceType: 'ResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceId: 'string',
      resourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PrepareMcpAuthorizationRequest extends $dara.Model {
  /**
   * @remarks
   * The business channel. Valid values: ENTERPRISE and BUSINESS. Default value: ENTERPRISE.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  /**
   * @remarks
   * The ID of the end user. If the user does not exist, automatic creation of a convenience account is performed.
   * 
   * This parameter is required.
   * 
   * @example
   * user01
   */
  endUserId?: string;
  /**
   * @remarks
   * The validity period of the token, in seconds. Default value: 15552000 (180 days). Valid values: 1 to 15552000.
   * 
   * @example
   * 15552000
   */
  expiration?: number;
  /**
   * @remarks
   * The authorized resource. Currently, only a single cloud desktop pool (DESKTOP_GROUP) is supported.
   * 
   * This parameter is required.
   */
  resource?: PrepareMcpAuthorizationRequestResource;
  static names(): { [key: string]: string } {
    return {
      businessChannel: 'BusinessChannel',
      endUserId: 'EndUserId',
      expiration: 'Expiration',
      resource: 'Resource',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessChannel: 'string',
      endUserId: 'string',
      expiration: 'number',
      resource: PrepareMcpAuthorizationRequestResource,
    };
  }

  validate() {
    if(this.resource && typeof (this.resource as any).validate === 'function') {
      (this.resource as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

