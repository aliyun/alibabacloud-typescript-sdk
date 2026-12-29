// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUploadInstancesResponseBodyInstanceList extends $dara.Model {
  /**
   * @remarks
   * The key algorithm used for the CSR. Valid values: RSA, ECC, and SM2.
   * 
   * @example
   * RSA_2048
   */
  algorithm?: string;
  /**
   * @remarks
   * All domain names.
   * 
   * @example
   * *.zlketang.com,zlketang.com
   */
  allDomain?: string;
  /**
   * @remarks
   * The CA brand. Valid values: WoSign, CFCA, DigiCert, GeoTrust, GlobalSign, vTrus, and Alibaba.
   * 
   * @example
   * DigiCert
   */
  brand?: string;
  /**
   * @remarks
   * The ID of the certificate.
   * 
   * @example
   * 18541349
   */
  certificateId?: number;
  /**
   * @remarks
   * The name of the certificate.
   * 
   * @example
   * cert-13216408
   */
  certificateName?: string;
  /**
   * @remarks
   * The status of the certificate. Valid values:
   * - **issued**: Issued.
   * - **revoked**: Revoked.
   * - **willExpire**: Expiring soon.
   * - **expired**: Expired.
   * 
   * @example
   * issued
   */
  certificateStatus?: string;
  /**
   * @remarks
   * The domain name bound to the certificate.
   * 
   * @example
   * test.com
   */
  domain?: string;
  /**
   * @remarks
   * The ID of the instance.
   * 
   * @example
   * cas_dv-cn-123
   */
  instanceId?: string;
  /**
   * @remarks
   * The issuer.
   * 
   * @example
   * Sectigo Limited
   */
  issuer?: string;
  /**
   * @remarks
   * The key length.
   * - For the RSA algorithm, the key length is typically 2048, 3072, or 4096.
   * - For the ECC and SM2 algorithms, the key length is typically 256.
   * 
   * @example
   * 2048
   */
  keySize?: number;
  /**
   * @remarks
   * The name of the contact.
   * 
   * @example
   * Wang Ao
   */
  name?: string;
  /**
   * @remarks
   * The end time of the certificate validity period.
   * 
   * @example
   * 1800143999000
   */
  notAfter?: number;
  /**
   * @remarks
   * The start time of the certificate validity period.
   * 
   * @example
   * 1774848538000
   */
  notBefore?: number;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * 123
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The Subject Alternative Names (SANs) of the certificate.
   * 
   * @example
   * 2019052465390263.ao.yrt-tech.com,www.2019052465390263.ao.yrt-tech.com
   */
  sans?: string;
  /**
   * @remarks
   * The instance status. Valid values:
   * - **inactive**: Pending use.
   * - **pending**: Under review. The latest certificate is committed for review.
   * - **willExpire**: Expiring soon.
   * - **expired**: Expired.
   * - **refund**: Refunded.
   * - **normal**: Normal.
   * - **closed**: Shutdown and unavailable.
   * 
   * @example
   * inactive
   */
  status?: string;
  /**
   * @remarks
   * Specifies whether hosting is enabled. Valid values:
   * - 1: Yes.
   * - 0: No.
   * 
   * @example
   * 1
   */
  trusteeFlag?: number;
  /**
   * @remarks
   * The number of cloud services where the certificate is deployed.
   * 
   * @example
   * 20
   */
  updatedCount?: number;
  /**
   * @remarks
   * The primary key of the uploaded instance.
   * 
   * @example
   * 17893
   */
  uploadInstanceId?: number;
  static names(): { [key: string]: string } {
    return {
      algorithm: 'Algorithm',
      allDomain: 'AllDomain',
      brand: 'Brand',
      certificateId: 'CertificateId',
      certificateName: 'CertificateName',
      certificateStatus: 'CertificateStatus',
      domain: 'Domain',
      instanceId: 'InstanceId',
      issuer: 'Issuer',
      keySize: 'KeySize',
      name: 'Name',
      notAfter: 'NotAfter',
      notBefore: 'NotBefore',
      resourceGroupId: 'ResourceGroupId',
      sans: 'Sans',
      status: 'Status',
      trusteeFlag: 'TrusteeFlag',
      updatedCount: 'UpdatedCount',
      uploadInstanceId: 'UploadInstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      algorithm: 'string',
      allDomain: 'string',
      brand: 'string',
      certificateId: 'number',
      certificateName: 'string',
      certificateStatus: 'string',
      domain: 'string',
      instanceId: 'string',
      issuer: 'string',
      keySize: 'number',
      name: 'string',
      notAfter: 'number',
      notBefore: 'number',
      resourceGroupId: 'string',
      sans: 'string',
      status: 'string',
      trusteeFlag: 'number',
      updatedCount: 'number',
      uploadInstanceId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListUploadInstancesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The instances.
   */
  instanceList?: ListUploadInstancesResponseBodyInstanceList[];
  /**
   * @remarks
   * The maximum number of entries to return per page. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token used to start the next query. An empty value indicates that no more results are available.
   * 
   * @example
   * 1d2db86sca4384811e0b5e8707e68181f
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 5D97F21E-2B95-4EA9-8A9B-2759E04A5B4C
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries returned.
   * 
   * @example
   * 23
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      instanceList: 'InstanceList',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceList: { 'type': 'array', 'itemType': ListUploadInstancesResponseBodyInstanceList },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.instanceList)) {
      $dara.Model.validateArray(this.instanceList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

