// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateIpamResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the default resource discovery association.
   * 
   * @example
   * ipam-res-disco-assoc-jt5fac8twugdbbgip****
   */
  defaultResourceDiscoveryAssociationId?: string;
  /**
   * @remarks
   * The instance ID of the default resource discovery.
   * 
   * @example
   * ipam-res-disco-jt5f2af2u6nk2z321****
   */
  defaultResourceDiscoveryId?: string;
  /**
   * @remarks
   * The instance ID of the IPAM.
   * 
   * @example
   * ipam-ccxbnsbhew0d6t****
   */
  ipamId?: string;
  /**
   * @remarks
   * The ID of the default private IPAM scope created by the system after the IPAM instance is created.
   * 
   * @example
   * ipam-scope-8wiontzmiy6cg0****
   */
  privateDefaultScopeId?: string;
  /**
   * @remarks
   * The ID of the default public IPAM scope created by the system after the IPAM instance is created.
   * 
   * @example
   * ipam-scope-r5c5c7bmym1brc****
   */
  publicDefaultScopeId?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 0ED8D006-F706-4D23-88ED-E11ED39DCAC0
   */
  requestId?: string;
  /**
   * @remarks
   * The number of resource discovery associations.
   * 
   * @example
   * 1
   */
  resourceDiscoveryAssociationCount?: number;
  static names(): { [key: string]: string } {
    return {
      defaultResourceDiscoveryAssociationId: 'DefaultResourceDiscoveryAssociationId',
      defaultResourceDiscoveryId: 'DefaultResourceDiscoveryId',
      ipamId: 'IpamId',
      privateDefaultScopeId: 'PrivateDefaultScopeId',
      publicDefaultScopeId: 'PublicDefaultScopeId',
      requestId: 'RequestId',
      resourceDiscoveryAssociationCount: 'ResourceDiscoveryAssociationCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultResourceDiscoveryAssociationId: 'string',
      defaultResourceDiscoveryId: 'string',
      ipamId: 'string',
      privateDefaultScopeId: 'string',
      publicDefaultScopeId: 'string',
      requestId: 'string',
      resourceDiscoveryAssociationCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

