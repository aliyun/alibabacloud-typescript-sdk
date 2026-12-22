// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class CreateCloudResourceRequestListenCertificates extends $dara.Model {
  /**
   * @remarks
   * The certificate type for HTTPS. Valid values:
   * 
   * - **default**: the default certificate.
   * 
   * - **extension**: the extension certificate.
   * 
   * @example
   * default
   */
  appliedType?: string;
  /**
   * @remarks
   * The ID of the certificate to add.
   * 
   * > You can call the [DescribeResourceInstanceCerts](https://help.aliyun.com/document_detail/2718120.html) operation to query the IDs of all SSL certificates associated with the cloud service instance.
   * 
   * @example
   * 123-cn-hangzhou
   */
  certificateId?: string;
  static names(): { [key: string]: string } {
    return {
      appliedType: 'AppliedType',
      certificateId: 'CertificateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appliedType: 'string',
      certificateId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCloudResourceRequestListen extends $dara.Model {
  /**
   * @remarks
   * The list of certificate IDs.
   */
  certificates?: CreateCloudResourceRequestListenCertificates[];
  /**
   * @remarks
   * The type of cipher suite to add. This parameter is used only when **HttpsPorts** is not empty, which indicates that the domain name uses HTTPS. Valid values:
   * 
   * - **1**: adds all cipher suites.
   * 
   * - **2**: adds strong cipher suites. This value is available only when **TLSVersion** is set to **tlsv1.2**.
   * 
   * - **99**: adds custom cipher suites. This value is available only when **TLSVersion** is not set to tlsv1.3.
   * 
   * @example
   * 1
   */
  cipherSuite?: number;
  /**
   * @remarks
   * The specific custom cipher suites to add. This parameter is used only when **CipherSuite** is set to **99**.
   */
  customCiphers?: string[];
  /**
   * @remarks
   * The domain name that is onboarded to WAF.
   * > This parameter is required only when the cloud service type is ddos. For other service types, leave this parameter empty.
   * > For the applicable scope of domain names, see the Anti-DDoS onboarding document listed in the operation description.
   * 
   * @example
   * www.c**sw.net
   */
  domain?: string;
  /**
   * @remarks
   * Specifies whether to support TLS 1.3. Valid values:
   * 
   * - **true**: supports TLS 1.3.
   * 
   * - **false**: does not support TLS 1.3.
   * 
   * > This parameter is used only when HttpsPorts is not empty, which indicates that the domain name uses HTTPS. When TLSVersion is set to tlsv1.3, this parameter must be set to true.
   * 
   * @example
   * true
   * 
   * **if can be null:**
   * true
   */
  enableTLSv3?: boolean;
  /**
   * @remarks
   * Specifies whether to enable HTTP/2. This parameter is used only when **HttpsPorts** is not empty, which indicates that the domain name uses HTTPS. Valid values:
   * 
   * - **true**: enables HTTP/2.
   * 
   * - **false** (default): disables HTTP/2.
   * 
   * @example
   * true
   */
  http2Enabled?: boolean;
  /**
   * @remarks
   * The port of the cloud service that is onboarded to WAF.
   * 
   * @example
   * 80
   */
  port?: number;
  /**
   * @remarks
   * The protocol type.
   * 
   * @example
   * http
   */
  protocol?: string;
  /**
   * @remarks
   * The ID of the cloud service instance.
   * 
   * > The instance must meet the applicable scope for onboarding the corresponding cloud service, such as instance specifications and region. For more information, see the onboarding document for the corresponding service listed in the operation description.
   * >
   * > This parameter is required when **ResourceProduct** is set to **ecs**, **clb4**, **clb7**, or **nlb**.
   * 
   * @example
   * lb-bp1*****
   */
  resourceInstanceId?: string;
  /**
   * @remarks
   * The type of the cloud service.
   * 
   * This parameter is required.
   * 
   * @example
   * clb4
   */
  resourceProduct?: string;
  /**
   * @remarks
   * Instance ID of the region where the cloud service resides.
   * 
   * 
   * 
   * > This parameter is required when instance ID of the instance to be onboarded is not synchronized to WAF.
   * > You can call the [SyncProductInstance](https://help.aliyun.com/document_detail/2743902.html) operation to synchronize ECS, CLB, and NLB assets, and call the [DescribeProductInstances](https://help.aliyun.com/document_detail/2743168.html) operation to query the synchronized cloud service assets and their region IDs.
   * 
   * @example
   * cn-hangzhou
   */
  resourceRegionId?: string;
  /**
   * @remarks
   * The TLS version to add. This parameter is used only when **HttpsPorts** is not empty, which indicates that the domain name uses HTTPS. Valid values:
   * - **tlsv1**: supports TLS 1.0 and later versions. This value provides the highest compatibility but lower security.
   * - **tlsv1.1**: supports TLS 1.1 and later versions. This value provides good compatibility and security.
   * - **tlsv1.2**: supports TLS 1.2 and later versions. This value provides good compatibility and the highest security.
   * - **tlsv1.3**: supports only TLS 1.3. This value provides the highest security but lower compatibility.
   * 
   * @example
   * tlsv1
   */
  TLSVersion?: string;
  static names(): { [key: string]: string } {
    return {
      certificates: 'Certificates',
      cipherSuite: 'CipherSuite',
      customCiphers: 'CustomCiphers',
      domain: 'Domain',
      enableTLSv3: 'EnableTLSv3',
      http2Enabled: 'Http2Enabled',
      port: 'Port',
      protocol: 'Protocol',
      resourceInstanceId: 'ResourceInstanceId',
      resourceProduct: 'ResourceProduct',
      resourceRegionId: 'ResourceRegionId',
      TLSVersion: 'TLSVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certificates: { 'type': 'array', 'itemType': CreateCloudResourceRequestListenCertificates },
      cipherSuite: 'number',
      customCiphers: { 'type': 'array', 'itemType': 'string' },
      domain: 'string',
      enableTLSv3: 'boolean',
      http2Enabled: 'boolean',
      port: 'number',
      protocol: 'string',
      resourceInstanceId: 'string',
      resourceProduct: 'string',
      resourceRegionId: 'string',
      TLSVersion: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.certificates)) {
      $dara.Model.validateArray(this.certificates);
    }
    if(Array.isArray(this.customCiphers)) {
      $dara.Model.validateArray(this.customCiphers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCloudResourceRequestRedirectRequestHeaders extends $dara.Model {
  /**
   * @remarks
   * The specified custom request header field.
   * 
   * @example
   * key1
   */
  key?: string;
  /**
   * @remarks
   * The value set for the custom request header field.
   * 
   * @example
   * value1
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCloudResourceRequestRedirect extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to maintain persistent connections. Valid values:
   * 
   * - **true** (default): maintains persistent connections.
   * 
   * - **false**: does not maintain persistent connections.
   * 
   * @example
   * true
   */
  keepalive?: boolean;
  /**
   * @remarks
   * The number of requests that reuse a persistent connection. Valid values: 60 to 1000.
   * 
   * > The number of requests that can be processed over a single persistent connection after persistent connections are enabled.
   * 
   * @example
   * 1000
   */
  keepaliveRequests?: number;
  /**
   * @remarks
   * The timeout period for idle persistent connections. Valid values: 10 to 3600. Default value: 3600. Unit: seconds.
   * 
   * > The period of time after which an idle persistent connection is released.
   * 
   * @example
   * 3600
   */
  keepaliveTimeout?: number;
  /**
   * @remarks
   * The maximum size of the request body. Valid values: 2 to 10. Default value: 2. Unit: GB.
   * > This parameter is supported only by the Ultimate Edition.
   * 
   * @example
   * 2
   */
  maxBodySize?: number;
  /**
   * @remarks
   * The read timeout period. Unit: seconds.
   * Valid values: 1 to 3600.
   * 
   * @example
   * 1
   */
  readTimeout?: number;
  /**
   * @remarks
   * The value format of this parameter is [**{"k":"_key_","v":"_value_"}**]. **_key_** specifies the custom request header field, and **_value_** specifies the value set for the field.
   * 
   * > If the custom header field already exists in the request, the system overwrites the value of the custom field in the request with the specified traffic mark value.
   */
  requestHeaders?: CreateCloudResourceRequestRedirectRequestHeaders[];
  /**
   * @remarks
   * The write timeout period. Unit: seconds.
   * Valid values: 1 to 3600.
   * 
   * @example
   * 1
   */
  writeTimeout?: number;
  /**
   * @remarks
   * The method that WAF uses to obtain the actual IP address of the client. Valid values:
   * 
   * - **0**: The client access traffic is not forwarded by other Layer 7 proxies before it reaches WAF.
   * 
   * - **1**: WAF reads the first value of the X-Forwarded-For (XFF) field in the request header as the client IP address.
   * 
   * - **2**: WAF reads the value of the custom field that you specified in the request header as the client IP address.
   * 
   * - **3**: WAF reads the Client IP address in the Proxy Protocol header as the client IP address.
   * 
   * @example
   * 1
   */
  xffHeaderMode?: number;
  /**
   * @remarks
   * The list of custom fields used to obtain the client IP address. The format is [**"header1","header2",...**].
   * 
   * > This parameter is required only when **XffHeaderMode** is set to 2, which indicates that WAF reads the value of the custom field that you specified in the request header as the client IP address.
   */
  xffHeaders?: string[];
  /**
   * @remarks
   * Specifies whether to pass the WAF protocol in the X-Forwarded-Proto header. Valid values:
   * 
   * - **true** (default): passes the WAF protocol.
   * 
   * - **false**: does not pass the WAF protocol.
   * 
   * @example
   * true
   */
  xffProto?: boolean;
  static names(): { [key: string]: string } {
    return {
      keepalive: 'Keepalive',
      keepaliveRequests: 'KeepaliveRequests',
      keepaliveTimeout: 'KeepaliveTimeout',
      maxBodySize: 'MaxBodySize',
      readTimeout: 'ReadTimeout',
      requestHeaders: 'RequestHeaders',
      writeTimeout: 'WriteTimeout',
      xffHeaderMode: 'XffHeaderMode',
      xffHeaders: 'XffHeaders',
      xffProto: 'XffProto',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keepalive: 'boolean',
      keepaliveRequests: 'number',
      keepaliveTimeout: 'number',
      maxBodySize: 'number',
      readTimeout: 'number',
      requestHeaders: { 'type': 'array', 'itemType': CreateCloudResourceRequestRedirectRequestHeaders },
      writeTimeout: 'number',
      xffHeaderMode: 'number',
      xffHeaders: { 'type': 'array', 'itemType': 'string' },
      xffProto: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.requestHeaders)) {
      $dara.Model.validateArray(this.requestHeaders);
    }
    if(Array.isArray(this.xffHeaders)) {
      $dara.Model.validateArray(this.xffHeaders);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCloudResourceRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * TagKey1
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * TagValue1
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCloudResourceRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the dry run mode. If this parameter is not specified, a normal request is initiated. Valid values:
   * - **true**: Initiates a dry run request to check whether the request meets the execution conditions without performing the specified operation. If the dry run fails, the corresponding error code is returned. If the dry run succeeds, the error code Waf.Pullin.DryRunOperation is returned.
   * - **false**: Initiates a normal request. The specified operation is performed if the check succeeds.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the WAF instance.
   * 
   * > You can call the [DescribeInstance](https://help.aliyun.com/document_detail/433756.html) operation to query the ID of the WAF instance.
   * 
   * This parameter is required.
   * 
   * @example
   * waf_v3prepaid_public_cn-***
   */
  instanceId?: string;
  /**
   * @remarks
   * The listener configuration.
   * 
   * This parameter is required.
   */
  listen?: CreateCloudResourceRequestListen;
  /**
   * @remarks
   * The UID of the current resource ownership.
   * 
   * @example
   * 123
   */
  ownerUserId?: string;
  /**
   * @remarks
   * The forwarding configuration.
   */
  redirect?: CreateCloudResourceRequestRedirect;
  /**
   * @remarks
   * The region where the WAF instance resides. Valid values:
   * 
   * - **cn-hangzhou**: the Chinese mainland.
   * 
   * - **ap-southeast-1**: outside the Chinese mainland.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud resource group.
   * 
   * @example
   * rg-acfm***q
   */
  resourceManagerResourceGroupId?: string;
  /**
   * @remarks
   * The list of tags. You can add up to 20 tags.
   */
  tag?: CreateCloudResourceRequestTag[];
  static names(): { [key: string]: string } {
    return {
      dryRun: 'DryRun',
      instanceId: 'InstanceId',
      listen: 'Listen',
      ownerUserId: 'OwnerUserId',
      redirect: 'Redirect',
      regionId: 'RegionId',
      resourceManagerResourceGroupId: 'ResourceManagerResourceGroupId',
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dryRun: 'boolean',
      instanceId: 'string',
      listen: CreateCloudResourceRequestListen,
      ownerUserId: 'string',
      redirect: CreateCloudResourceRequestRedirect,
      regionId: 'string',
      resourceManagerResourceGroupId: 'string',
      tag: { 'type': 'array', 'itemType': CreateCloudResourceRequestTag },
    };
  }

  validate() {
    if(this.listen && typeof (this.listen as any).validate === 'function') {
      (this.listen as any).validate();
    }
    if(this.redirect && typeof (this.redirect as any).validate === 'function') {
      (this.redirect as any).validate();
    }
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

