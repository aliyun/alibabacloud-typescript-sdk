// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCustomCertificateRequestApiPassthroughExtensionsKeyUsage extends $dara.Model {
  /**
   * @remarks
   * Content commitment (non-repudiation). Originally named NonRepudiation. Allows the certificate key to be used for content commitment.
   * 
   * @example
   * false
   */
  contentCommitment?: boolean;
  /**
   * @remarks
   * Data encryption. Used to encrypt data.
   * 
   * @example
   * false
   */
  dataEncipherment?: boolean;
  /**
   * @remarks
   * When KeyAgreement is true, used to mark that the certificate key can only be used for decryption.
   * 
   * @example
   * false
   */
  decipherOnly?: boolean;
  /**
   * @remarks
   * Digital signature. Allows the certificate private key to be used for digital signatures and the certificate public key to be used to verify digital signatures.
   * 
   * @example
   * true
   */
  digitalSignature?: boolean;
  /**
   * @remarks
   * When KeyAgreement is true, used to mark that the certificate key can only be used for encryption.
   * 
   * @example
   * false
   */
  encipherOnly?: boolean;
  /**
   * @remarks
   * Key agreement.
   * 
   * @example
   * false
   */
  keyAgreement?: boolean;
  /**
   * @remarks
   * Secret key encryption. Allows the certificate key to encrypt and protect other keys.
   * 
   * @example
   * false
   */
  keyEncipherment?: boolean;
  /**
   * @remarks
   * Non-repudiation (equivalent to contentCommitment). Renamed to ContentCommitment in the X.509 standard.
   * 
   * @example
   * false
   */
  nonRepudiation?: boolean;
  static names(): { [key: string]: string } {
    return {
      contentCommitment: 'ContentCommitment',
      dataEncipherment: 'DataEncipherment',
      decipherOnly: 'DecipherOnly',
      digitalSignature: 'DigitalSignature',
      encipherOnly: 'EncipherOnly',
      keyAgreement: 'KeyAgreement',
      keyEncipherment: 'KeyEncipherment',
      nonRepudiation: 'NonRepudiation',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentCommitment: 'boolean',
      dataEncipherment: 'boolean',
      decipherOnly: 'boolean',
      digitalSignature: 'boolean',
      encipherOnly: 'boolean',
      keyAgreement: 'boolean',
      keyEncipherment: 'boolean',
      nonRepudiation: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCustomCertificateRequestApiPassthroughExtensionsSubjectAlternativeNames extends $dara.Model {
  /**
   * @remarks
   * Valid values:
   * 
   * - otherName: A value starting with # indicates hex-encoded ASN1; otherwise, it is a UTF8String.
   * - rfc822Name: Email address.
   * - dNSName: Domain name.
   * - directoryName: X.500 DN.
   * - uniformResourceIdentifier: Uniform Resource Identifier (URI).
   * - iPAddress: IP address.
   * - registeredID: OID.
   * 
   * This parameter is required.
   * 
   * @example
   * dNSName
   */
  type?: string;
  /**
   * @remarks
   * The value that conforms to the Type definition.
   * - otherName: A value starting with # indicates hex-encoded ASN1; otherwise, it is a UTF8String. Special processing for otherName: If the value starts with #, remove # and hex-decode it into an ASN1 structure (ASN1Primitive.fromByteArray). Otherwise, wrap it as DERUTF8String.
   * - rfc822Name: Email address, such as user@example.com.
   * - dNSName: Domain name, such as www.example.com.
   * - directoryName: X.500 DN, such as CN=Test,O=Org.
   * - uniformResourceIdentifier: URI, such as https://example.com.
   * - iPAddress: IP address, such as 192.168.1.1.
   * - registeredID: OID, such as 1.2.3.4.
   * 
   * @example
   * rfc822Name:
   * example.aliyundoc.com
   * 
   * dNSName:
   * learn.aliyundoc.com
   * 
   * uniformResourceIdentifier:
   * acs:ecs:regionid:15619224785*****:instance/i-bp1bzvz55uz27hf*****
   * 
   * iPAddress:
   * 127.0.0.1
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      type: 'Type',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      type: 'string',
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

export class CreateCustomCertificateRequestApiPassthroughExtensions extends $dara.Model {
  /**
   * @remarks
   * Controls the critical flag of the extension. If a parameter is required, the criticals list includes the parameter name.
   */
  criticals?: string[];
  /**
   * @remarks
   * The extended key usages. Type: List<String>. The following predefined names and custom OIDs are supported:
   */
  extendedKeyUsages?: string[];
  /**
   * @remarks
   * The key usage.
   */
  keyUsage?: CreateCustomCertificateRequestApiPassthroughExtensionsKeyUsage;
  /**
   * @remarks
   * The subject alternative names (SANs). Type: List<Extensions.SubjectAlternativeName>. Each item contains type (GeneralNameType enum) and value (string).
   */
  subjectAlternativeNames?: CreateCustomCertificateRequestApiPassthroughExtensionsSubjectAlternativeNames[];
  static names(): { [key: string]: string } {
    return {
      criticals: 'Criticals',
      extendedKeyUsages: 'ExtendedKeyUsages',
      keyUsage: 'KeyUsage',
      subjectAlternativeNames: 'SubjectAlternativeNames',
    };
  }

  static types(): { [key: string]: any } {
    return {
      criticals: { 'type': 'array', 'itemType': 'string' },
      extendedKeyUsages: { 'type': 'array', 'itemType': 'string' },
      keyUsage: CreateCustomCertificateRequestApiPassthroughExtensionsKeyUsage,
      subjectAlternativeNames: { 'type': 'array', 'itemType': CreateCustomCertificateRequestApiPassthroughExtensionsSubjectAlternativeNames },
    };
  }

  validate() {
    if(Array.isArray(this.criticals)) {
      $dara.Model.validateArray(this.criticals);
    }
    if(Array.isArray(this.extendedKeyUsages)) {
      $dara.Model.validateArray(this.extendedKeyUsages);
    }
    if(this.keyUsage && typeof (this.keyUsage as any).validate === 'function') {
      (this.keyUsage as any).validate();
    }
    if(Array.isArray(this.subjectAlternativeNames)) {
      $dara.Model.validateArray(this.subjectAlternativeNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCustomCertificateRequestApiPassthroughSubjectCustomAttributes extends $dara.Model {
  /**
   * @remarks
   * The custom attribute key, which must comply with industry standards. Examples:
   * 
   * - 2.5.4.6: Country code
   * - 2.5.4.10: Organization
   * - 2.5.4.11: Organizational unit name
   * - 2.5.4.12: Title
   * - 2.5.4.3: Common name
   * - 2.5.4.9: Street
   * - 2.5.4.5: Serial number
   * - 2.5.4.7: Locality
   * - 2.5.4.8: State or province
   * - 1.3.6.1.4.1.37244.1.1: Matter certificate - Node ID
   * - 1.3.6.1.4.1.37244.1.5: Matter certificate - Fabric ID
   * - 1.3.6.1.4.1.37244.2.1: Matter certificate Vendor ID (VID)
   * - 1.3.6.1.4.1.37244.2.2: Matter certificate Product ID (PID)
   * 
   * @example
   * 2.5.4.3
   */
  objectIdentifier?: string;
  /**
   * @remarks
   * The custom attribute value.
   * 
   * @example
   * Aliyun
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      objectIdentifier: 'ObjectIdentifier',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      objectIdentifier: 'string',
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

export class CreateCustomCertificateRequestApiPassthroughSubject extends $dara.Model {
  /**
   * @remarks
   * The common name of the certificate subject.
   * 
   * @example
   * Zhang San
   */
  commonName?: string;
  /**
   * @remarks
   * The country code. Use the two-letter country code defined in ISO 3166-1. For more information, see [ISO](https://www.iso.org/obp/ui/#search/code/).
   * 
   * @example
   * CN
   */
  country?: string;
  /**
   * @remarks
   * The subject property of the custom certificate.
   */
  customAttributes?: CreateCustomCertificateRequestApiPassthroughSubjectCustomAttributes[];
  /**
   * @remarks
   * The name of the city where the organization is located. Chinese and English characters are supported.
   * 
   * @example
   * Hangzhou
   */
  locality?: string;
  /**
   * @remarks
   * The organization name.
   * 
   * @example
   * XXX Company
   */
  organization?: string;
  /**
   * @remarks
   * The name of the department or branch under the organization.
   * 
   * @example
   * XXX Department
   */
  organizationUnit?: string;
  /**
   * @remarks
   * <props="china">The name of the province, municipality, or autonomous region where the organization associated with the CA certificate is located.
   * <props="intl">The name of the province or state where the organization associated with the CA certificate is located.
   * 
   * @example
   * Zhejiang Province
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      commonName: 'CommonName',
      country: 'Country',
      customAttributes: 'CustomAttributes',
      locality: 'Locality',
      organization: 'Organization',
      organizationUnit: 'OrganizationUnit',
      state: 'State',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commonName: 'string',
      country: 'string',
      customAttributes: { 'type': 'array', 'itemType': CreateCustomCertificateRequestApiPassthroughSubjectCustomAttributes },
      locality: 'string',
      organization: 'string',
      organizationUnit: 'string',
      state: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.customAttributes)) {
      $dara.Model.validateArray(this.customAttributes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCustomCertificateRequestApiPassthrough extends $dara.Model {
  /**
   * @remarks
   * The certificate extensions.
   */
  extensions?: CreateCustomCertificateRequestApiPassthroughExtensions;
  /**
   * @remarks
   * The serial number of the custom certificate (must be a long integer).
   * 
   * @example
   * 16889526086333
   */
  serialNumber?: string;
  /**
   * @remarks
   * The certificate subject name.
   */
  subject?: CreateCustomCertificateRequestApiPassthroughSubject;
  static names(): { [key: string]: string } {
    return {
      extensions: 'Extensions',
      serialNumber: 'SerialNumber',
      subject: 'Subject',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extensions: CreateCustomCertificateRequestApiPassthroughExtensions,
      serialNumber: 'string',
      subject: CreateCustomCertificateRequestApiPassthroughSubject,
    };
  }

  validate() {
    if(this.extensions && typeof (this.extensions as any).validate === 'function') {
      (this.extensions as any).validate();
    }
    if(this.subject && typeof (this.subject as any).validate === 'function') {
      (this.subject as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCustomCertificateRequestTags extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * testKey
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * 1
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

export class CreateCustomCertificateRequest extends $dara.Model {
  /**
   * @remarks
   * The pass-through parameter. Call example:
   * `  {
   *     "apiPassthrough": {
   *       "extensions": {
   *         "keyUsage": {
   *           "digitalSignature": true,
   *           "keyEncipherment": true
   *         },
   *         "extendedKeyUsages": ["serverAuth", "clientAuth"],
   *         "subjectAlternativeNames": [
   *           {"type": "dNSName", "value": "www.example.com"},
   *           {"type": "dNSName", "value": "example.com"},
   *           {"type": "iPAddress", "value": "192.168.1.1"}
   *         ],
   *         "criticals": ["ExtendedKeyUsages"]
   *       }
   *     }
   *   }`
   */
  apiPassthrough?: CreateCustomCertificateRequestApiPassthrough;
  /**
   * @remarks
   * The CSR content. You can generate a CSR by using the OpenSSL or Keytool tool. For more information, see [How to create a CSR file](https://help.aliyun.com/document_detail/42218.html).
   * 
   * This parameter is required.
   * 
   * @example
   * -----BEGIN CERTIFICATE REQUEST-----
   * MIIBczCCARgCAQAwgYoxFDASBgNVBAMMC2FsaXl1bi50ZXN0MQ0wCwYDVQQ
   * ...
   * ...
   * ...
   * vbIgMQIhAKHDWD6/WAMbtezAt4bysJ/BZIDz1jPWuUR5GV4TJ/mS
   * -----END CERTIFICATE REQUEST-----
   */
  csr?: string;
  /**
   * @remarks
   * Specifies whether to include the CRL address. Valid values:
   * 
   * - 0: No.
   * - 1: Yes.
   * 
   * @example
   * 1
   */
  enableCrl?: number;
  /**
   * @remarks
   * Specifies whether to obtain the certificate immediately. Valid values:
   * 
   * - 0: Issues the certificate asynchronously.
   * - 1: Issues the certificate immediately.
   * - 2: Issues the certificate immediately and returns the CA certificate chain.
   * 
   * @example
   * 0
   */
  immediately?: number;
  /**
   * @remarks
   * The CA certificate identifier. This parameter must point to a SUB_ROOT (end-entity) CA. If a ROOT CA is used, the API operation returns OperationDenied.NotSupport.
   * 
   * This parameter is required.
   * 
   * @example
   * 1ed4068c-6f1b-6deb-8e32-3f8439a851cb
   */
  parentIdentifier?: string;
  /**
   * @remarks
   * The resource group ID. You can obtain this ID by calling the [ListResources](https://help.aliyun.com/document_detail/2716559.html) API operation.
   * 
   * @example
   * rg-aek****wia
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The list of tags.
   */
  tags?: CreateCustomCertificateRequestTags[];
  /**
   * @remarks
   * The certificate validity period. The validity period cannot exceed the instance validity period. Both relative time and absolute time are supported.
   * 
   * Relative time: The supported units are year, month, and day.
   * 
   * - Year: y
   * - Month: m
   * - Day: d
   * 
   * Absolute time: GMT time is used. Format: `yyyy-MM-dd\"T\"HH:mm:ss\"Z\"`
   * 
   * - Specify the end time: $NotAfter
   * - Specify the start time and end time: $NotBefore/$NotAfter
   * 
   * This parameter is required.
   * 
   * @example
   * Relative time:
   * ● 1y
   * ● 3m
   * ● 7d
   * 
   * Absolute time:
   * ● 2006-01-02T15:04:05Z
   * ● 2006-01-02T15:04:05Z/2023-03-09T17:48:13Z
   */
  validity?: string;
  /**
   * @remarks
   * The user-defined identifier.
   * 
   * @example
   * XXX068c-6f1b-6deb-8e32-3f8439a8XXX
   */
  customIdentifier?: string;
  static names(): { [key: string]: string } {
    return {
      apiPassthrough: 'ApiPassthrough',
      csr: 'Csr',
      enableCrl: 'EnableCrl',
      immediately: 'Immediately',
      parentIdentifier: 'ParentIdentifier',
      resourceGroupId: 'ResourceGroupId',
      tags: 'Tags',
      validity: 'Validity',
      customIdentifier: 'customIdentifier',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiPassthrough: CreateCustomCertificateRequestApiPassthrough,
      csr: 'string',
      enableCrl: 'number',
      immediately: 'number',
      parentIdentifier: 'string',
      resourceGroupId: 'string',
      tags: { 'type': 'array', 'itemType': CreateCustomCertificateRequestTags },
      validity: 'string',
      customIdentifier: 'string',
    };
  }

  validate() {
    if(this.apiPassthrough && typeof (this.apiPassthrough as any).validate === 'function') {
      (this.apiPassthrough as any).validate();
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

