// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDiscoveryAssetsResponseBodyDiscoveryAssetsAssetInfo extends $dara.Model {
  /**
   * @remarks
   * The subtype of the cloud asset.
   * 
   * @example
   * 0
   */
  assetSubType?: number;
  /**
   * @remarks
   * The Asset Type of the cloud asset.
   * 
   * @example
   * 0
   */
  assetType?: number;
  /**
   * @remarks
   * The instance ID of the cloud asset.
   * 
   * @example
   * i-bp18ifsr1tu1dx39****
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the cloud asset instance. If the name is empty, the instance ID is returned instead.
   * 
   * @example
   * db-server-01
   */
  instanceName?: string;
  /**
   * @remarks
   * The ID of the region where the cloud asset is located.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The vendor of the cloud asset. A value of 0 indicates Alibaba Cloud.
   * 
   * @example
   * 0
   */
  vendor?: number;
  static names(): { [key: string]: string } {
    return {
      assetSubType: 'AssetSubType',
      assetType: 'AssetType',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      regionId: 'RegionId',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetSubType: 'number',
      assetType: 'number',
      instanceId: 'string',
      instanceName: 'string',
      regionId: 'string',
      vendor: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDiscoveryAssetsResponseBodyDiscoveryAssetsTagList extends $dara.Model {
  /**
   * @remarks
   * The ID of the tag.
   * 
   * @example
   * 1
   */
  tagId?: number;
  static names(): { [key: string]: string } {
    return {
      tagId: 'TagId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tagId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDiscoveryAssetsResponseBodyDiscoveryAssets extends $dara.Model {
  /**
   * @remarks
   * The public key algorithm of the certificate.
   * 
   * @example
   * RSA
   */
  algorithm?: string;
  /**
   * @remarks
   * The list of application components.
   */
  applicationList?: string[];
  /**
   * @remarks
   * The number of cloud assets associated with the IP address.
   * 
   * @example
   * 3
   */
  assetCount?: number;
  /**
   * @remarks
   * The asset details. It is a JSON string and is returned only in the subdomain scenario. The keys include portPreview (port preview list), portTotalCount, urlCount, pageUrlCount, apiUrlCount, staticUrlCount, and apiCount.
   * 
   * @example
   * {"portPreview":["80","443"],"portTotalCount":2,"urlCount":10,"pageUrlCount":6,"apiUrlCount":4,"staticUrlCount":3,"apiCount":2}
   */
  assetDetail?: string;
  /**
   * @remarks
   * The associated cloud asset information.
   */
  assetInfo?: ListDiscoveryAssetsResponseBodyDiscoveryAssetsAssetInfo;
  /**
   * @remarks
   * The organization of the certificate subject.
   * 
   * @example
   * Example Organization
   */
  brand?: string;
  /**
   * @remarks
   * The type of the certificate.
   * 
   * @example
   * DV
   */
  certType?: string;
  /**
   * @remarks
   * The version of the certificate.
   * 
   * @example
   * 3
   */
  certVersion?: string;
  /**
   * @remarks
   * The country or region to which the IP address belongs.
   * 
   * @example
   * CN
   */
  country?: string;
  /**
   * @remarks
   * The creation time. It is a UNIX timestamp in milliseconds. In the subdomain scenario, this is the WHOIS registration time. In the certificate scenario, this is the effective period of the certificate. In the website scenario, this is the discovery time.
   * 
   * @example
   * 1657244824669
   */
  createTime?: number;
  /**
   * @remarks
   * The WHOIS name server information. It is returned as an original string and may be a JSON array string.
   * 
   * @example
   * ["ns1.example.test"]
   */
  dns?: string;
  /**
   * @remarks
   * The subdomain. In the domain name details scenario, this is a concatenation of the domain name and port. In the cloud resource scenario, this is the asset key.
   * 
   * @example
   * www.example.test
   */
  domain?: string;
  /**
   * @remarks
   * The original value of the WHOIS domain name status.
   * 
   * @example
   * ok
   */
  domainStatus?: string;
  /**
   * @remarks
   * The expiration time. It is a UNIX timestamp in milliseconds. In the subdomain scenario, this is the WHOIS expiration time. In the certificate scenario, this is the expiration time of the certificate.
   * 
   * @example
   * 1688780824669
   */
  expireTime?: number;
  /**
   * @remarks
   * The ISP to which the IP address belongs.
   * 
   * @example
   * Alibaba
   */
  ISP?: string;
  /**
   * @remarks
   * The ID of the asset record.
   * 
   * @example
   * 12345
   */
  id?: number;
  /**
   * @remarks
   * The IP address.
   * 
   * @example
   * 1.2.3.4
   */
  ipAddress?: string;
  /**
   * @remarks
   * The organization of the certificate issuer.
   * 
   * @example
   * Example CA
   */
  issuer?: string;
  /**
   * @remarks
   * The status of the certificate. Valid values:
   * - **ASSIGNED**: Normal.
   * - **EXPIRED**: Expired.
   * - **INVALID**: Invalid.
   * 
   * @example
   * ASSIGNED
   */
  licenseStatus?: string;
  /**
   * @remarks
   * The owning department. This field is returned only in the subdomain scenario.
   * 
   * @example
   * Security Department
   */
  ownerDepartment?: string;
  /**
   * @remarks
   * The port.
   * 
   * @example
   * 8443
   */
  port?: string;
  /**
   * @remarks
   * The number of open ports for the IP address.
   * 
   * @example
   * 5
   */
  portCount?: number;
  /**
   * @remarks
   * The product fingerprint.
   * 
   * @example
   * nginx
   */
  product?: string;
  /**
   * @remarks
   * The protocol.
   * 
   * @example
   * https
   */
  protocol?: string;
  /**
   * @remarks
   * The domain name registrar.
   * 
   * @example
   * DNSPod, Inc.
   */
  reg?: string;
  /**
   * @remarks
   * The list of associated domain names.
   */
  relatedDomain?: string[];
  /**
   * @remarks
   * The list of associated IP addresses.
   */
  relatedIP?: string[];
  /**
   * @remarks
   * The ID of the cloud resource associated with the certificate.
   * 
   * @example
   * cas-8vb3a9f2****
   */
  resourceId?: string;
  /**
   * @remarks
   * The name of the cloud resource associated with the certificate.
   * 
   * @example
   * example-cert-resource
   */
  resourceName?: string;
  /**
   * @remarks
   * The root domain name.
   * 
   * @example
   * example.test
   */
  rootDomain?: string;
  /**
   * @remarks
   * The certificate sequence number.
   * 
   * @example
   * 0A1B2C3D4E5F
   */
  serialNumber?: string;
  /**
   * @remarks
   * The service fingerprint.
   * 
   * @example
   * https
   */
  service?: string;
  /**
   * @remarks
   * The source of the asset. Valid values:
   * - **CLOUD_ASSET**: Cloud asset.
   * - **MULTI_CLOUD_ASSET**: Multi-cloud asset.
   * - **OUT_CLOUD**: Off-cloud asset.
   * - **BLUE_TEAM_SCAN**: Blue team scan.
   * - **ALIYUN_OPENAPI**: Alibaba Cloud OpenAPI.
   * - **BLUE_TEAM_CUSTOM_FEATURE**: Blue team custom feature.
   * 
   * @example
   * CLOUD_ASSET
   */
  source?: string;
  /**
   * @remarks
   * The ownership status of the asset. Valid values:
   * - **ASSIGNED**: Confirmed.
   * - **UNCONFIRMED**: Unconfirmed.
   * - **UNDER_INVESTIGATION**: Under investigation.
   * - **IGNORED**: Ignored.
   * - **NOT_OWNED**: Not owned.
   * 
   * @example
   * ASSIGNED
   */
  status?: string;
  /**
   * @remarks
   * The subdomain to which the website belongs.
   * 
   * @example
   * www.example.test
   */
  subDomain?: string;
  /**
   * @remarks
   * The list of asset tags. The list returns only TagId.
   */
  tagList?: ListDiscoveryAssetsResponseBodyDiscoveryAssetsTagList[];
  /**
   * @remarks
   * The name of the website. This field is not returned in the current version.
   * 
   * @example
   * example-site
   */
  webName?: string;
  /**
   * @remarks
   * The URL of the website.
   * 
   * @example
   * https://www.example.test/one
   */
  webUrl?: string;
  /**
   * @remarks
   * The version of the website. This field is not returned in the current version.
   * 
   * @example
   * 1.0
   */
  webVersion?: string;
  static names(): { [key: string]: string } {
    return {
      algorithm: 'Algorithm',
      applicationList: 'ApplicationList',
      assetCount: 'AssetCount',
      assetDetail: 'AssetDetail',
      assetInfo: 'AssetInfo',
      brand: 'Brand',
      certType: 'CertType',
      certVersion: 'CertVersion',
      country: 'Country',
      createTime: 'CreateTime',
      dns: 'Dns',
      domain: 'Domain',
      domainStatus: 'DomainStatus',
      expireTime: 'ExpireTime',
      ISP: 'ISP',
      id: 'Id',
      ipAddress: 'IpAddress',
      issuer: 'Issuer',
      licenseStatus: 'LicenseStatus',
      ownerDepartment: 'OwnerDepartment',
      port: 'Port',
      portCount: 'PortCount',
      product: 'Product',
      protocol: 'Protocol',
      reg: 'Reg',
      relatedDomain: 'RelatedDomain',
      relatedIP: 'RelatedIP',
      resourceId: 'ResourceId',
      resourceName: 'ResourceName',
      rootDomain: 'RootDomain',
      serialNumber: 'SerialNumber',
      service: 'Service',
      source: 'Source',
      status: 'Status',
      subDomain: 'SubDomain',
      tagList: 'TagList',
      webName: 'WebName',
      webUrl: 'WebUrl',
      webVersion: 'WebVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      algorithm: 'string',
      applicationList: { 'type': 'array', 'itemType': 'string' },
      assetCount: 'number',
      assetDetail: 'string',
      assetInfo: ListDiscoveryAssetsResponseBodyDiscoveryAssetsAssetInfo,
      brand: 'string',
      certType: 'string',
      certVersion: 'string',
      country: 'string',
      createTime: 'number',
      dns: 'string',
      domain: 'string',
      domainStatus: 'string',
      expireTime: 'number',
      ISP: 'string',
      id: 'number',
      ipAddress: 'string',
      issuer: 'string',
      licenseStatus: 'string',
      ownerDepartment: 'string',
      port: 'string',
      portCount: 'number',
      product: 'string',
      protocol: 'string',
      reg: 'string',
      relatedDomain: { 'type': 'array', 'itemType': 'string' },
      relatedIP: { 'type': 'array', 'itemType': 'string' },
      resourceId: 'string',
      resourceName: 'string',
      rootDomain: 'string',
      serialNumber: 'string',
      service: 'string',
      source: 'string',
      status: 'string',
      subDomain: 'string',
      tagList: { 'type': 'array', 'itemType': ListDiscoveryAssetsResponseBodyDiscoveryAssetsTagList },
      webName: 'string',
      webUrl: 'string',
      webVersion: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.applicationList)) {
      $dara.Model.validateArray(this.applicationList);
    }
    if(this.assetInfo && typeof (this.assetInfo as any).validate === 'function') {
      (this.assetInfo as any).validate();
    }
    if(Array.isArray(this.relatedDomain)) {
      $dara.Model.validateArray(this.relatedDomain);
    }
    if(Array.isArray(this.relatedIP)) {
      $dara.Model.validateArray(this.relatedIP);
    }
    if(Array.isArray(this.tagList)) {
      $dara.Model.validateArray(this.tagList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDiscoveryAssetsResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of entries on the current page.
   * 
   * @example
   * 10
   */
  count?: number;
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The number of entries returned per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 100
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDiscoveryAssetsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of discovered assets.
   */
  discoveryAssets?: ListDiscoveryAssetsResponseBodyDiscoveryAssets[];
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: ListDiscoveryAssetsResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request. It is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot and locate issues.
   * 
   * @example
   * 3B3F3A90-46A5-4023-A2D8-D68B14262F96
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      discoveryAssets: 'DiscoveryAssets',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      discoveryAssets: { 'type': 'array', 'itemType': ListDiscoveryAssetsResponseBodyDiscoveryAssets },
      pageInfo: ListDiscoveryAssetsResponseBodyPageInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.discoveryAssets)) {
      $dara.Model.validateArray(this.discoveryAssets);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

