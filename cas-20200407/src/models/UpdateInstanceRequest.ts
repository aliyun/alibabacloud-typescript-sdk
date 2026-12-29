// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateInstanceRequestTags extends $dara.Model {
  /**
   * @remarks
   * The tag key of the instance. Valid values of N: **1** to **20**. If you specify this parameter, it cannot be an empty string.
   * 
   * The tag key can be up to 64 characters in length, and cannot start with `aliyun` or `acs:`. It cannot contain `http://` or `https://`.
   * 
   * @example
   * test
   */
  tagKey?: string;
  /**
   * @remarks
   * The tag value of the instance. Valid values of N: **1** to **20**. If you specify this parameter, it can be an empty string.
   * 
   * The tag value can be up to 128 characters in length, and cannot start with `aliyun` or `acs:`. It cannot contain `http://` or `https://`.
   * 
   * @example
   * test
   */
  tagValue?: string;
  static names(): { [key: string]: string } {
    return {
      tagKey: 'TagKey',
      tagValue: 'TagValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tagKey: 'string',
      tagValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable automatic hosting. Valid values:
   * - enable: Enabled.
   * - disable: Disabled.
   * 
   * @example
   * enable
   */
  autoReissue?: string;
  /**
   * @remarks
   * The auto-renewal status. Valid values:
   * 
   * - **enable**: Auto-renewal.
   * - **disable**: Manual renewal. You are notified by internal messages before the instance expires.
   * 
   * @example
   * enable
   */
  autoRenewalStatus?: string;
  /**
   * @remarks
   * The name of the instance. When a certificate is issued, this name is used as the default name of the certificate.
   * 
   * @example
   * 123
   */
  certificateName?: string;
  /**
   * @remarks
   * The city where the company or organization to which the user who purchases the certificate belongs is located. This field is required when generating a CSR for a DV certificate. Default value: Beijing.
   * 
   * @example
   * Beijing
   */
  city?: string;
  /**
   * @remarks
   * The ID of the company information. This parameter is required for OV and EV certificates. Otherwise, you cannot call the ApplyCertificate operation to apply for a certificate.
   * 
   * @example
   * 44211
   */
  companyId?: number;
  /**
   * @remarks
   * The list of contact IDs. If contacts already exist, you do not need to specify this parameter. If no contacts are configured, you must specify at least one contact ID. Otherwise, you cannot call the ApplyCertificate operation to apply for a certificate later.
   */
  contactIdList?: number[];
  /**
   * @remarks
   * The code of the country or region where the organization specified in the certificate is located. For example, CN indicates China, and US indicates the United States. This field is required when generating a CSR for a DV certificate. Default value: CN.
   * 
   * @example
   * CN
   */
  countryCode?: string;
  /**
   * @remarks
   * The content of the CSR. You can use the OpenSSL or Keytool tool to generate a CSR. For more information, see [How to create a CSR file](https://help.aliyun.com/document_detail/42218.html).
   * 
   * @example
   * -----BEGIN CERTIFICATE REQUEST----- ...... -----END CERTIFICATE REQUEST-----
   */
  csr?: string;
  /**
   * @remarks
   * The domain name to be bound to the certificate. The requirements are as follows:
   * 
   * - You can specify a single domain name or a wildcard domain name, such as `*.aliyundoc.com`.
   * - You can specify multiple domain names. Separate multiple domain names with commas (,). Whether a free domain name is provided is determined based on the first domain name.
   * 
   * >Notice:  
   * 
   * If multiple domain names are bound to the certificate, this parameter is required. This parameter and the **Csr** parameter cannot be empty at the same time. If you specify both this parameter and the **Csr** parameter, the value of the **CN** field in the **Csr** parameter is used as the domain name bound to the certificate.
   * 
   * @example
   * test.com
   */
  domain?: string;
  /**
   * @remarks
   * Specifies whether to only precheck this request. Valid values:
   * 
   * true: The system checks the request but does not create the instance. Check items include whether required parameters are specified, the request format, service limits, and ECS inventory. If the check fails, the corresponding error is returned. If the check succeeds, the error code DryRunOperation is returned.
   * 
   * false (default): The system sends a normal request and creates the instance if the check succeeds.
   * 
   * @example
   * False
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The method to generate the certificate signing request (CSR). Default value: online. Valid values:
   * - online: The system generates the CSR, and the Csr parameter is ignored.
   * - upload: You upload the CSR, and the Csr parameter is required.
   * 
   * @example
   * online
   */
  generateCsrMethod?: string;
  /**
   * @remarks
   * The ID of the instance. You can obtain the instance ID by purchasing a subscription instance in the Alibaba Cloud Management Console. The format is cas_dv-cn-XXX.
   * 
   * This parameter is required.
   * 
   * @example
   * cas-cn-68n1mm16****
   */
  instanceId?: string;
  /**
   * @remarks
   * The certificate algorithm. Default value: RSA_2048. Valid values:
   * - **RSA_2048**
   * - **RSA_3072**
   * - **RSA_4096**
   * - **ECC_256**
   * - **SM2**
   * 
   * @example
   * RSA_2048
   */
  keyAlgorithm?: string;
  /**
   * @remarks
   * The province or region where the company is located. This field is required when generating a CSR for a DV certificate. Default value: Beijing.
   * 
   * @example
   * Beijing
   */
  province?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-ae******4wia
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The list of tags.
   */
  tags?: UpdateInstanceRequestTags[];
  /**
   * @remarks
   * The verification method for the certificate application. Valid values:
   * - DNS: DNS verification, which uses a TXT or CNAME record.
   * - HTTP: File verification.
   * 
   * @example
   * DNS
   */
  validationMethod?: string;
  static names(): { [key: string]: string } {
    return {
      autoReissue: 'AutoReissue',
      autoRenewalStatus: 'AutoRenewalStatus',
      certificateName: 'CertificateName',
      city: 'City',
      companyId: 'CompanyId',
      contactIdList: 'ContactIdList',
      countryCode: 'CountryCode',
      csr: 'Csr',
      domain: 'Domain',
      dryRun: 'DryRun',
      generateCsrMethod: 'GenerateCsrMethod',
      instanceId: 'InstanceId',
      keyAlgorithm: 'KeyAlgorithm',
      province: 'Province',
      resourceGroupId: 'ResourceGroupId',
      tags: 'Tags',
      validationMethod: 'ValidationMethod',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoReissue: 'string',
      autoRenewalStatus: 'string',
      certificateName: 'string',
      city: 'string',
      companyId: 'number',
      contactIdList: { 'type': 'array', 'itemType': 'number' },
      countryCode: 'string',
      csr: 'string',
      domain: 'string',
      dryRun: 'boolean',
      generateCsrMethod: 'string',
      instanceId: 'string',
      keyAlgorithm: 'string',
      province: 'string',
      resourceGroupId: 'string',
      tags: { 'type': 'array', 'itemType': UpdateInstanceRequestTags },
      validationMethod: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.contactIdList)) {
      $dara.Model.validateArray(this.contactIdList);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

