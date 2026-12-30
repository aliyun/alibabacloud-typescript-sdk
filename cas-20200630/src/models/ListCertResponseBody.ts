// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCertResponseBodyList extends $dara.Model {
  /**
   * @remarks
   * The expiration time of the certificate (UTC/GMT).
   * 
   * @example
   * Mon Nov 05 16:33:52 CST 2035
   */
  afterDate?: string;
  /**
   * @remarks
   * The service expiration time of the client certificate. The value is a timestamp. Unit: milliseconds.
   * >**BeforeTime** and **AfterTime** must be both empty or both specified.
   * 
   * @example
   * 1728921600000
   */
  afterTime?: number;
  /**
   * @remarks
   * The algorithm type.
   * 
   * @example
   * RSA
   */
  algorithm?: string;
  /**
   * @remarks
   * The name set for the issued certificate.
   * 
   * @example
   * test
   */
  aliasName?: string;
  /**
   * @remarks
   * The issuance time of the certificate (UTC/GMT).
   * 
   * @example
   * Wed Nov 05 16:33:52 CST 2025
   */
  beforeDate?: string;
  /**
   * @remarks
   * The issuance time of the client certificate. The value is a timestamp. Default value: the time when you call this operation. Unit: milliseconds.
   * 
   * >**BeforeTime** and **AfterTime** must be both empty or both specified.
   * 
   * @example
   * 1728921600000
   */
  beforeTime?: number;
  /**
   * @remarks
   * The type of the certificate. Valid values:
   * 
   * - free: Free certificate.
   * - cas: Cloud Shield certificate.
   * - upload: Custom upload.
   * 
   * @example
   * Server
   */
  certificateType?: string;
  /**
   * @remarks
   * The primary domain name bound to the certificate.
   * 
   * @example
   * www.kfsjn.xyz
   */
  commonName?: string;
  /**
   * @remarks
   * The custom identifier of the user, which is a unique key.
   * 
   * @example
   * ***b86sca4384811e0b5e8707e68***
   */
  customIdentifier?: string;
  /**
   * @remarks
   * The extended field.
   * 
   * @example
   * {"appId":"APP_PFHMIGUHKDUW6S3N7ZL2"}
   */
  extra?: string;
  /**
   * @remarks
   * The ID of the data source to which the certificate order belongs.
   * 
   * @example
   * 1806958
   */
  id?: number;
  /**
   * @remarks
   * The certificate identifier.
   * 
   * @example
   * 1ef539a8-1e1f-6b88-8c11-21cf01a203e9
   */
  identifier?: string;
  /**
   * @remarks
   * Specifies whether the certificate can be used. Valid values:
   * 
   * - true: The certificate can be used.
   * - false: The certificate cannot be used.
   * 
   * @example
   * true
   */
  keyExportable?: boolean;
  /**
   * @remarks
   * The organization of the certificate.
   * 
   * @example
   * test
   */
  organization?: string;
  /**
   * @remarks
   * The name of the company or organization to which the user who purchased the certificate belongs.
   * 
   * @example
   * IT
   */
  organizationUnit?: string;
  /**
   * @remarks
   * The certificate serial number.
   * 
   * @example
   * 3a3ee3c3597d675e
   */
  serialNumber?: string;
  /**
   * @remarks
   * The status of the certificate. Valid values:
   * 
   * - ISSUE: Normal.
   * - REVOKE: Revoked.
   * 
   * @example
   * complete
   */
  status?: string;
  /**
   * @remarks
   * The ID of the subscription relationship.
   * 
   * @example
   * SubjectDn
   */
  subjectDn?: string;
  /**
   * @remarks
   * The certificate tags.
   */
  tags?: string[];
  static names(): { [key: string]: string } {
    return {
      afterDate: 'AfterDate',
      afterTime: 'AfterTime',
      algorithm: 'Algorithm',
      aliasName: 'AliasName',
      beforeDate: 'BeforeDate',
      beforeTime: 'BeforeTime',
      certificateType: 'CertificateType',
      commonName: 'CommonName',
      customIdentifier: 'CustomIdentifier',
      extra: 'Extra',
      id: 'Id',
      identifier: 'Identifier',
      keyExportable: 'KeyExportable',
      organization: 'Organization',
      organizationUnit: 'OrganizationUnit',
      serialNumber: 'SerialNumber',
      status: 'Status',
      subjectDn: 'SubjectDn',
      tags: 'Tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      afterDate: 'string',
      afterTime: 'number',
      algorithm: 'string',
      aliasName: 'string',
      beforeDate: 'string',
      beforeTime: 'number',
      certificateType: 'string',
      commonName: 'string',
      customIdentifier: 'string',
      extra: 'string',
      id: 'number',
      identifier: 'string',
      keyExportable: 'boolean',
      organization: 'string',
      organizationUnit: 'string',
      serialNumber: 'string',
      status: 'string',
      subjectDn: 'string',
      tags: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCertResponseBody extends $dara.Model {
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
   * The ID of the data source to which the certificate belongs.
   */
  list?: ListCertResponseBodyList[];
  /**
   * @remarks
   * The maximum number of entries to return in this request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token used to start the next query. If NextToken is empty, no more results are available.
   * 
   * @example
   * 1d2db86sca4384811e0b5e8707e68181f
   */
  nextToken?: string;
  /**
   * @remarks
   * The total number of pages.
   * 
   * @example
   * 1
   */
  pageCount?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 15C66C7B-671A-4297-9187-2C4477247A74
   */
  requestId?: string;
  /**
   * @remarks
   * The total size of the certificate. Unit: bytes.
   * 
   * @example
   * 50
   */
  showSize?: number;
  /**
   * @remarks
   * The total number of certificates.
   * 
   * @example
   * 10
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      list: 'List',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageCount: 'PageCount',
      requestId: 'RequestId',
      showSize: 'ShowSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      list: { 'type': 'array', 'itemType': ListCertResponseBodyList },
      maxResults: 'number',
      nextToken: 'string',
      pageCount: 'number',
      requestId: 'string',
      showSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.list)) {
      $dara.Model.validateArray(this.list);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

