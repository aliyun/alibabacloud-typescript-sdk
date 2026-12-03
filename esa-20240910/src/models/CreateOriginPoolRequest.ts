// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateOriginPoolRequestOriginsAuthConf extends $dara.Model {
  /**
   * @remarks
   * The access key required for private authentication.
   * 
   * @example
   * yourAccessKeyID
   */
  accessKey?: string;
  /**
   * @remarks
   * The authentication type. Valid values:
   * 
   * - public: public read/write. Used when the origin server is an OSS or S3 origin server with public read/write access.
   * - private_same_account: private access within the same account. Used when the origin server is an OSS origin server and the authentication type is private access within the same account.
   * - private_cross_account: private access across accounts. Used when the origin server is an OSS origin server and the authentication type is private access across accounts.
   * - private: private access. Used when the origin server is an S3 origin server and the authentication type is private access.
   * 
   * @example
   * public
   */
  authType?: string;
  /**
   * @remarks
   * The origin server region required when the origin server is AWS S3.
   * 
   * @example
   * us-east-1
   */
  region?: string;
  /**
   * @remarks
   * The secret key required for private authentication.
   * 
   * @example
   * yourAccessKeySecret
   */
  secretKey?: string;
  /**
   * @remarks
   * The signature version required when the origin server is AWS S3.
   * 
   * @example
   * v2
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      accessKey: 'AccessKey',
      authType: 'AuthType',
      region: 'Region',
      secretKey: 'SecretKey',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessKey: 'string',
      authType: 'string',
      region: 'string',
      secretKey: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateOriginPoolRequestOrigins extends $dara.Model {
  /**
   * @remarks
   * The addresses of the origin server, such as www.example.com. If Type is set to tunnel_route, enter the decimal character string of an existing tunnel routing ID.
   * 
   * @example
   * www.example.com
   */
  address?: string;
  /**
   * @remarks
   * The authentication information. If the origin server is an OSS or S3 origin server that requires authentication, you must specify the authentication configuration.
   */
  authConf?: CreateOriginPoolRequestOriginsAuthConf;
  /**
   * @remarks
   * Specifies whether the origin server is enabled. Valid values:
   * 
   * - true: Enabled.
   * - false: Disabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The request header included in back-to-origin requests. Only the Host header is supported.
   * 
   * @example
   * {
   *         "Host": [
   *           "example.com"
   *         ]
   *       }
   */
  header?: any;
  /**
   * @remarks
   * The IP protocol version used for back-to-origin requests. Valid values:
   * 
   * - round_robin: the default policy. Randomly polls IPv4 or IPv6 origin servers.
   * - ipv4_first: prioritizes IPv4 origin servers.
   * - ipv6_first: prioritizes IPv6 origin servers.
   * - follow: prioritizes the IP version used by the client.
   * 
   * @example
   * round_robin
   */
  ipVersionPolicy?: string;
  /**
   * @remarks
   * The name of the origin server. The name must be unique within an origin pool.
   * 
   * @example
   * origin1
   */
  name?: string;
  /**
   * @remarks
   * The type of the origin server. Valid values:
   * 
   * - ip_domain: an origin server specified by an IP address or a domain name.
   * - OSS: an OSS origin server.
   * - S3: an AWS S3 origin server.
   * - tunnel_route: a tunnel route origin server. Set Address to an existing tunnel route ID. You do not need to specify InnerType and SourceInfo.
   * 
   * @example
   * ip_domain
   */
  type?: string;
  /**
   * @remarks
   * The weight of the origin server. Valid values: integers from 0 to 100.
   * 
   * @example
   * 50
   */
  weight?: number;
  static names(): { [key: string]: string } {
    return {
      address: 'Address',
      authConf: 'AuthConf',
      enabled: 'Enabled',
      header: 'Header',
      ipVersionPolicy: 'IpVersionPolicy',
      name: 'Name',
      type: 'Type',
      weight: 'Weight',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      authConf: CreateOriginPoolRequestOriginsAuthConf,
      enabled: 'boolean',
      header: 'any',
      ipVersionPolicy: 'string',
      name: 'string',
      type: 'string',
      weight: 'number',
    };
  }

  validate() {
    if(this.authConf && typeof (this.authConf as any).validate === 'function') {
      (this.authConf as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateOriginPoolRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the origin pool is enabled. Valid values:
   * 
   * - true: Enabled.
   * - false: Disabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The name of the origin pool. The name must be unique within a site.
   * 
   * This parameter is required.
   * 
   * @example
   * pool1
   */
  name?: string;
  /**
   * @remarks
   * The origin servers added to the origin pool. Specify multiple origin servers as an array.
   */
  origins?: CreateOriginPoolRequestOrigins[];
  /**
   * @remarks
   * The site ID. You can call the [ListSites](https://help.aliyun.com/document_detail/2850189.html) operation to obtain the site ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 21655860979****
   */
  siteId?: number;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
      name: 'Name',
      origins: 'Origins',
      siteId: 'SiteId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      name: 'string',
      origins: { 'type': 'array', 'itemType': CreateOriginPoolRequestOrigins },
      siteId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.origins)) {
      $dara.Model.validateArray(this.origins);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

