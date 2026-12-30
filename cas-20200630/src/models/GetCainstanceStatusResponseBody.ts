// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCAInstanceStatusResponseBodyInstanceStatusList extends $dara.Model {
  /**
   * @remarks
   * The expiration date of the private CA certificate. The value is a UNIX timestamp in milliseconds.
   * 
   * > This parameter is returned only when the **Status** is **USED** (the private CA instance is enabled) or **REVOKE** (the private CA instance is revoked).
   * 
   * @example
   * 1792944000000
   */
  afterTime?: number;
  /**
   * @remarks
   * The issuance date of the private CA certificate. The value is a UNIX timestamp in milliseconds.
   * 
   * > This parameter is returned only when the **Status** is **USED** (the private CA instance is enabled) or **REVOKE** (the private CA instance is revoked).
   * 
   * @example
   * 1635177600000
   */
  beforeTime?: number;
  /**
   * @remarks
   * The number of certificates that have been issued by the private CA instance.
   * 
   * @example
   * 1
   */
  certIssuedCount?: number;
  /**
   * @remarks
   * The total number of certificates that the private CA instance can issue.
   * 
   * For a private root CA instance whose **Type** is **ROOT**, this parameter indicates the number of subordinate CA certificates that can be issued.
   * For a private subordinate CA instance whose **Type** is **SUB_ROOT**, this parameter indicates the total number of client certificates and server certificates that can be issued.
   * 
   * @example
   * 10
   */
  certTotalCount?: number;
  /**
   * @remarks
   * The unique identifier of the private CA certificate.
   * 
   * > This parameter is returned only when the **Status** is **USED** (the private CA instance is enabled) or **REVOKE** (the private CA instance is revoked).
   * 
   * @example
   * a7bb2dd212a2112128cd5cc9b753****
   */
  identifier?: string;
  /**
   * @remarks
   * The ID of the private CA instance.
   * 
   * @example
   * cas-member-0hmi****
   */
  instanceId?: string;
  /**
   * @remarks
   * The Alibaba Cloud account ID of the CA owner. This parameter is returned only when the CA is shared by another account to the current account.
   * 
   * @example
   * 1234567890123456
   */
  ownerUserId?: number;
  /**
   * @remarks
   * The status of the private CA instance. Valid values:
   * 
   * - **BUY**: Purchased but not enabled.
   * - **USED**: Enabled.
   * - **REFUND**: Refunded.
   * - **REVOKE**: Revoked.
   * 
   * @example
   * USED
   */
  status?: string;
  /**
   * @remarks
   * The type of the private CA instance. Valid values:
   * 
   * - **ROOT**: Root CA instance.
   * - **SUB_ROOT**: Subordinate CA instance.
   * 
   * @example
   * ROOT
   */
  type?: string;
  /**
   * @remarks
   * The expiration date of the private CA instance. The value is a UNIX timestamp in milliseconds.
   * 
   * > This parameter corresponds to the subscription duration that you selected when you purchased the private CA instance, which is the validity period of the Private Certificate Authority.
   * 
   * @example
   * 1637251200000
   */
  useExpireTime?: number;
  static names(): { [key: string]: string } {
    return {
      afterTime: 'AfterTime',
      beforeTime: 'BeforeTime',
      certIssuedCount: 'CertIssuedCount',
      certTotalCount: 'CertTotalCount',
      identifier: 'Identifier',
      instanceId: 'InstanceId',
      ownerUserId: 'OwnerUserId',
      status: 'Status',
      type: 'Type',
      useExpireTime: 'UseExpireTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      afterTime: 'number',
      beforeTime: 'number',
      certIssuedCount: 'number',
      certTotalCount: 'number',
      identifier: 'string',
      instanceId: 'string',
      ownerUserId: 'number',
      status: 'string',
      type: 'string',
      useExpireTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCAInstanceStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status details of the private CA instance.
   */
  instanceStatusList?: GetCAInstanceStatusResponseBodyInstanceStatusList[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 25589516-2A56-5159-AB88-4A1D9824E183
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceStatusList: 'InstanceStatusList',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceStatusList: { 'type': 'array', 'itemType': GetCAInstanceStatusResponseBodyInstanceStatusList },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instanceStatusList)) {
      $dara.Model.validateArray(this.instanceStatusList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

