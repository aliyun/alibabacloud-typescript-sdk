// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDomainAdvanceConfigsResponseBodyDomainConfigsProfile extends $dara.Model {
  /**
   * @remarks
   * The certificate status, which indicates the HTTPS protocol status. Valid values:
   * 
   * - **0**: abnormal, such as no certificate uploaded or the uploaded certificate is invalid
   * 
   * - **1**: normal, which indicates that a valid certificate is uploaded
   * 
   * @example
   * 1
   */
  certStatus?: number;
  /**
   * @remarks
   * The cluster type of the WAF instance. Valid values:
   * 
   * - **0** (default): physical cluster
   * 
   * - **1**: virtual cluster, which refers to a WAF exclusive cluster
   * 
   * @example
   * 0
   */
  clusterType?: number;
  /**
   * @remarks
   * The CNAME address assigned by the WAF instance for the domain name configuration.
   * 
   * @example
   * ****dsbpkt75zeiok5mta2j5l7hggcrm.****.com
   */
  cname?: string;
  /**
   * @remarks
   * Specifies whether an exclusive IP address is used. Valid values:
   * 
   * - **0**: no
   * 
   * - **1**: yes
   * 
   * @example
   * 0
   */
  exclusiveVipStatus?: number;
  /**
   * @remarks
   * Specifies whether intelligent load balancing is enabled. Valid values:
   * 
   * - **off**: no
   * 
   * - **on**: yes
   * 
   * @example
   * on
   */
  GSLBStatus?: string;
  /**
   * @remarks
   * The list of HTTP 2.0 ports.
   */
  http2Port?: number[];
  /**
   * @remarks
   * The list of HTTP ports.
   */
  httpPort?: number[];
  /**
   * @remarks
   * The list of HTTPS ports.
   */
  httpsPort?: number[];
  /**
   * @remarks
   * Specifies whether IPv6 security protection is started. Valid values:
   * 
   * - **0**: shutdown
   * 
   * - **1**: started
   * 
   * @example
   * 1
   */
  ipv6Status?: number;
  /**
   * @remarks
   * The type of the CNAME parse record. Valid values:
   * 
   * - **-1**: points to the origin server
   * 
   * - **0**: points to the IP address of the WAF instance
   * 
   * - **1**: points to the virtual cluster IP address of WAF
   * 
   * @example
   * 0
   */
  resolvedType?: number;
  /**
   * @remarks
   * The list of origin server addresses.
   * 
   * @example
   * ["39.XX.XX.197"]
   */
  rs?: string[];
  /**
   * @remarks
   * The service status of the IP address of the WAF instance or the virtual cluster IP address of WAF that is currently in use. Valid values:
   * 
   * - **0**: normal
   * 
   * - **1**: scrubs traffic
   * 
   * - **2**: blackhole filtering status
   * 
   * @example
   * 0
   */
  vipServiceStatus?: number;
  static names(): { [key: string]: string } {
    return {
      certStatus: 'CertStatus',
      clusterType: 'ClusterType',
      cname: 'Cname',
      exclusiveVipStatus: 'ExclusiveVipStatus',
      GSLBStatus: 'GSLBStatus',
      http2Port: 'Http2Port',
      httpPort: 'HttpPort',
      httpsPort: 'HttpsPort',
      ipv6Status: 'Ipv6Status',
      resolvedType: 'ResolvedType',
      rs: 'Rs',
      vipServiceStatus: 'VipServiceStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certStatus: 'number',
      clusterType: 'number',
      cname: 'string',
      exclusiveVipStatus: 'number',
      GSLBStatus: 'string',
      http2Port: { 'type': 'array', 'itemType': 'number' },
      httpPort: { 'type': 'array', 'itemType': 'number' },
      httpsPort: { 'type': 'array', 'itemType': 'number' },
      ipv6Status: 'number',
      resolvedType: 'number',
      rs: { 'type': 'array', 'itemType': 'string' },
      vipServiceStatus: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.http2Port)) {
      $dara.Model.validateArray(this.http2Port);
    }
    if(Array.isArray(this.httpPort)) {
      $dara.Model.validateArray(this.httpPort);
    }
    if(Array.isArray(this.httpsPort)) {
      $dara.Model.validateArray(this.httpsPort);
    }
    if(Array.isArray(this.rs)) {
      $dara.Model.validateArray(this.rs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDomainAdvanceConfigsResponseBodyDomainConfigs extends $dara.Model {
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * www.aliyundoc.com
   */
  domain?: string;
  /**
   * @remarks
   * The domain configuration.
   */
  profile?: DescribeDomainAdvanceConfigsResponseBodyDomainConfigsProfile;
  static names(): { [key: string]: string } {
    return {
      domain: 'Domain',
      profile: 'Profile',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: 'string',
      profile: DescribeDomainAdvanceConfigsResponseBodyDomainConfigsProfile,
    };
  }

  validate() {
    if(this.profile && typeof (this.profile as any).validate === 'function') {
      (this.profile as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDomainAdvanceConfigsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed configuration information of the domain names.
   */
  domainConfigs?: DescribeDomainAdvanceConfigsResponseBodyDomainConfigs[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * D7861F61-5B61-46CE-A47C-6B19160D5EB0
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      domainConfigs: 'DomainConfigs',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainConfigs: { 'type': 'array', 'itemType': DescribeDomainAdvanceConfigsResponseBodyDomainConfigs },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.domainConfigs)) {
      $dara.Model.validateArray(this.domainConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

