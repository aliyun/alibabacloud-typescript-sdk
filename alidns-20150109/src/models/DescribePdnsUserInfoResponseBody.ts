// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePdnsUserInfoResponseBodyUserInfo extends $dara.Model {
  /**
   * @remarks
   * The enabled access security types. INSECURE indicates unencrypted access, and SECURE indicates encrypted access.
   * 
   * @example
   * SECURE
   */
  availableAccessSecurityType?: string;
  /**
   * @remarks
   * The enabled Public DNS services.
   * 
   * @example
   * HTTP,HTTPS
   */
  availableService?: string;
  /**
   * @remarks
   * The dedicated configuration ID for Public DNS.
   * 
   * @example
   * 1***1
   */
  pdnsId?: number;
  /**
   * @remarks
   * The SecretKey for configuring the IP address range for UDP access.
   * 
   * @example
   * 1c09*******
   */
  secretKey?: string;
  /**
   * @remarks
   * The service type of Public DNS.
   * 
   * @example
   * normal
   */
  serviceType?: string;
  /**
   * @remarks
   * The service status of Public DNS.
   * 
   * @example
   * AVAILABLE
   */
  state?: string;
  /**
   * @remarks
   * The status of the network traffic analysis switch for public recursion.
   * 
   * @example
   * CLOSED
   */
  statisticSwitchStatus?: string;
  /**
   * @remarks
   * The disabled Public DNS services.
   * 
   * @example
   * ALL
   */
  stoppedService?: string;
  static names(): { [key: string]: string } {
    return {
      availableAccessSecurityType: 'AvailableAccessSecurityType',
      availableService: 'AvailableService',
      pdnsId: 'PdnsId',
      secretKey: 'SecretKey',
      serviceType: 'ServiceType',
      state: 'State',
      statisticSwitchStatus: 'StatisticSwitchStatus',
      stoppedService: 'StoppedService',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availableAccessSecurityType: 'string',
      availableService: 'string',
      pdnsId: 'number',
      secretKey: 'string',
      serviceType: 'string',
      state: 'string',
      statisticSwitchStatus: 'string',
      stoppedService: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePdnsUserInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique request ID.
   * 
   * @example
   * FD552816-FCC8-4832-B4A2-2DA0C2BA1688
   */
  requestId?: string;
  /**
   * @remarks
   * The user information.
   */
  userInfo?: DescribePdnsUserInfoResponseBodyUserInfo;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      userInfo: 'UserInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      userInfo: DescribePdnsUserInfoResponseBodyUserInfo,
    };
  }

  validate() {
    if(this.userInfo && typeof (this.userInfo as any).validate === 'function') {
      (this.userInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

