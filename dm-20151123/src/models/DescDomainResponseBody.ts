// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescDomainResponseBody extends $dara.Model {
  /**
   * @remarks
   * The CNAME verification status. Valid values:
   * - 0: Successful.
   * - 1: Failed.
   * 
   * @example
   * 1
   */
  cnameAuthStatus?: string;
  /**
   * @remarks
   * Indicates whether the host record of the CNAME record is modified. Valid values:
   * - 1: Modified. Changing the value back to the original value is also considered a modification.
   * - 0: Not modified.
   * 
   * @example
   * 0
   */
  cnameConfirmStatus?: string;
  /**
   * @remarks
   * The custom part of the CNAME host record.
   * 
   * @example
   * dmtrace
   */
  cnameRecord?: string;
  /**
   * @remarks
   * The creation time in ISO 8601 UTC format, accurate to the minute.
   * 
   * @example
   * 2025-03-19T12:49Z
   */
  createTime?: string;
  /**
   * @remarks
   * Indicates whether the domain name is the default domain name. Valid values:
   * 
   * - 0: No. **[Deprecated]**
   * 
   * @example
   * 0
   */
  defaultDomain?: string;
  /**
   * @remarks
   * The DKIM verification status, which indicates whether the DKIM record configured in DNS has passed the verification. Valid values:
   * - 0: Passed.
   * - 1: Failed.
   * 
   * @example
   * 0
   */
  dkimAuthStatus?: string;
  /**
   * @remarks
   * The DKIM public key value, which is the value of the DKIM record that you need to configure in DNS.
   * 
   * @example
   * v=DKIM1; k=rsa; p=MIGfMA0GCSqGSI...
   */
  dkimPublicKey?: string;
  /**
   * @remarks
   * The DKIM host record, which is the key of the DKIM record that you need to configure in DNS.
   * 
   * @example
   * aliyun-cn-hangzhou._domainkey.hangzhou26
   */
  dkimRR?: string;
  /**
   * @remarks
   * The length of the RSA key used for DKIM, such as 1024 or 2048.
   * 
   * @example
   * 1024
   */
  dkimRsaLength?: number;
  /**
   * @remarks
   * The DMARC verification status, which indicates whether the DMARC record configured in DNS has passed the verification. Valid values:
   * - 0: Passed.
   * - 1: Failed.
   * 
   * @example
   * 1
   */
  dmarcAuthStatus?: number;
  /**
   * @remarks
   * The DMARC host record value.
   * 
   * @example
   * _dmarc.example
   */
  dmarcHostRecord?: string;
  /**
   * @remarks
   * The DMARC record value.
   * 
   * @example
   * v=DMARC1;p=none;rua=mailto:dmarc_report@service.aliyun.com
   */
  dmarcRecord?: string;
  /**
   * @remarks
   * The DMARC record value resolved through the public domain name.
   * 
   * @example
   * v=DMARC1;p=none;rua=mailto:dmarc_report@service.aliyun.com
   */
  dnsDmarc?: string;
  /**
   * @remarks
   * The MX record value resolved through the public domain name.
   * 
   * @example
   * mx01.dm.aliyun.com
   */
  dnsMx?: string;
  /**
   * @remarks
   * The SPF record value resolved through the public domain name.
   * 
   * @example
   * v=spf1 include:spf1.dm.aliyun.com -all
   */
  dnsSpf?: string;
  /**
   * @remarks
   * The ownership record value resolved through the public domain name.
   * 
   * @example
   * 0c40d5f125af4e42892a
   */
  dnsTxt?: string;
  /**
   * @remarks
   * The domain name ID.
   * 
   * @example
   * 158910
   */
  domainId?: string;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * test.example.net
   */
  domainName?: string;
  /**
   * @remarks
   * The domain name status, which indicates whether the verification is successful. Valid values:
   * 
   * - **0**: Available. The verification is successful.
   * - **1**: Unavailable. The verification fails.
   * 
   * @example
   * 1
   */
  domainStatus?: string;
  /**
   * @remarks
   * The ownership record provided by the DirectMail console.
   * 
   * @example
   * 0c40d5f125af4e42892a
   */
  domainType?: string;
  /**
   * @remarks
   * The domain name version. A value of 0 indicates the legacy version, and a value of 1 indicates the new version. The configuration items required to pass the verification vary based on the version.
   * 
   * @example
   * 0
   */
  domainVersion?: number;
  /**
   * @remarks
   * The host record.
   * 
   * @example
   * example
   */
  hostRecord?: string;
  /**
   * @remarks
   * The ICP filing status. A value of **1** indicates that the domain name is filed. A value of **0** indicates that the domain name is not filed.
   * 
   * @example
   * 1
   */
  icpStatus?: string;
  /**
   * @remarks
   * The MX verification status. Valid values:
   * - 0: Successful.
   * - 1: Failed.
   * 
   * @example
   * 1
   */
  mxAuthStatus?: string;
  /**
   * @remarks
   * The MX record value provided by the DirectMail console.
   * 
   * @example
   * mx01.dm.aliyun.com
   */
  mxRecord?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 51B74264-46B4-43C8-A9A0-6B8E8BC04F34
   */
  requestId?: string;
  /**
   * @remarks
   * The SPF verification status. Valid values:
   * - 0: Successful.
   * - 1: Failed.
   * 
   * @example
   * 1
   */
  spfAuthStatus?: string;
  /**
   * @remarks
   * The SPF record value provided by the DirectMail console.
   * 
   * @example
   * include:spf1.dm.aliyun.com
   */
  spfRecord?: string;
  /**
   * @remarks
   * The SPF record. Previously, the SPF display content needed to be calculated by the client based on the spfRecord field in the response. The new spfRecordV2 field replaces spfRecord, and the client can directly display the value of this field.
   * 
   * @example
   * v=spf1 include:spf1.dm.aliyun.com -all
   */
  spfRecordV2?: string;
  /**
   * @remarks
   * The primary domain name.
   * 
   * @example
   * example.com
   */
  tlDomainName?: string;
  /**
   * @remarks
   * The CNAME record value provided by the DirectMail console.
   * 
   * @example
   * tracedm.aliyuncs.com
   */
  tracefRecord?: string;
  static names(): { [key: string]: string } {
    return {
      cnameAuthStatus: 'CnameAuthStatus',
      cnameConfirmStatus: 'CnameConfirmStatus',
      cnameRecord: 'CnameRecord',
      createTime: 'CreateTime',
      defaultDomain: 'DefaultDomain',
      dkimAuthStatus: 'DkimAuthStatus',
      dkimPublicKey: 'DkimPublicKey',
      dkimRR: 'DkimRR',
      dkimRsaLength: 'DkimRsaLength',
      dmarcAuthStatus: 'DmarcAuthStatus',
      dmarcHostRecord: 'DmarcHostRecord',
      dmarcRecord: 'DmarcRecord',
      dnsDmarc: 'DnsDmarc',
      dnsMx: 'DnsMx',
      dnsSpf: 'DnsSpf',
      dnsTxt: 'DnsTxt',
      domainId: 'DomainId',
      domainName: 'DomainName',
      domainStatus: 'DomainStatus',
      domainType: 'DomainType',
      domainVersion: 'DomainVersion',
      hostRecord: 'HostRecord',
      icpStatus: 'IcpStatus',
      mxAuthStatus: 'MxAuthStatus',
      mxRecord: 'MxRecord',
      requestId: 'RequestId',
      spfAuthStatus: 'SpfAuthStatus',
      spfRecord: 'SpfRecord',
      spfRecordV2: 'SpfRecordV2',
      tlDomainName: 'TlDomainName',
      tracefRecord: 'TracefRecord',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cnameAuthStatus: 'string',
      cnameConfirmStatus: 'string',
      cnameRecord: 'string',
      createTime: 'string',
      defaultDomain: 'string',
      dkimAuthStatus: 'string',
      dkimPublicKey: 'string',
      dkimRR: 'string',
      dkimRsaLength: 'number',
      dmarcAuthStatus: 'number',
      dmarcHostRecord: 'string',
      dmarcRecord: 'string',
      dnsDmarc: 'string',
      dnsMx: 'string',
      dnsSpf: 'string',
      dnsTxt: 'string',
      domainId: 'string',
      domainName: 'string',
      domainStatus: 'string',
      domainType: 'string',
      domainVersion: 'number',
      hostRecord: 'string',
      icpStatus: 'string',
      mxAuthStatus: 'string',
      mxRecord: 'string',
      requestId: 'string',
      spfAuthStatus: 'string',
      spfRecord: 'string',
      spfRecordV2: 'string',
      tlDomainName: 'string',
      tracefRecord: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

