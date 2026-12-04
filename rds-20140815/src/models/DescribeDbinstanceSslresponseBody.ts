// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDBInstanceSSLResponseBody extends $dara.Model {
  /**
   * @remarks
   * The authentication method for an ApsaraDB RDS for PostgreSQL instance with cloud disks. Valid values:
   * - **cert**
   * - **prefer**
   * - **verify-ca**
   * - **verify-full**: Supported by ApsaraDB RDS for PostgreSQL 12 and later.
   * 
   * @example
   * cert
   */
  ACL?: string;
  /**
   * @remarks
   * The server certificate type for an ApsaraDB RDS for PostgreSQL instance with cloud disks. Valid values:
   * - **aliyun**: Cloud certificate.
   * - **custom**: Custom certificate.
   * - **self-signed**: self-signing certificate. This value is returned for existing instances that use self-signing certificates.
   * 
   * @example
   * aliyun
   */
  CAType?: string;
  /**
   * @remarks
   * The public key of the client certificate authority (CA) for an ApsaraDB RDS for PostgreSQL instance with cloud disks.
   * 
   * @example
   * -----BEGIN CERTIFICATE-----MIID*****viXk=-----END CERTIFICATE-----
   */
  clientCACert?: string;
  /**
   * @remarks
   * The expiration time of the public key of the client certificate authority (CA) for an ApsaraDB RDS for PostgreSQL instance with cloud disks. The time follows the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time is displayed in UTC.
   * 
   * This parameter is not supported. You can ignore this parameter.
   * 
   * @example
   * 2027-11-09T00:00:00Z
   */
  clientCACertExpireTime?: string;
  /**
   * @remarks
   * The client certificate revocation list file for an ApsaraDB RDS for PostgreSQL instance with cloud disks.
   * 
   * @example
   * -----BEGIN X509 CRL-----MIIB****19mg==-----END X509 CRL-----
   */
  clientCertRevocationList?: string;
  /**
   * @remarks
   * The SSL-protected endpoint.
   * 
   * @example
   * rm-bp162dfr55g47****.mysql.rds.aliyuncs.com
   */
  connectionString?: string;
  /**
   * @remarks
   * Specifies whether the [forced SSL encryption](https://help.aliyun.com/document_detail/95715.html) feature is enabled for an ApsaraDB RDS for SQL Server instance. Valid values:
   * 
   * - **1**: Enabled.
   * - **0**: Disabled.
   * 
   * @example
   * 1
   */
  forceEncryption?: string;
  /**
   * @remarks
   * The current SSL link configuration status for an ApsaraDB RDS for PostgreSQL instance with cloud disks. Valid values:
   * 
   * - **success**: Successful.
   * - **setting**: Configuring.
   * - **failed**: Failed.
   * 
   * @example
   * setting
   */
  lastModifyStatus?: string;
  /**
   * @remarks
   * The reason for the current SSL link configuration status of an ApsaraDB RDS for PostgreSQL instance with cloud disks.
   * 
   * @example
   * Modify DB Instance SSL Config.
   */
  modifyStatusReason?: string;
  /**
   * @remarks
   * The authentication method for the replication permission of an ApsaraDB RDS for PostgreSQL instance with cloud disks. Valid values:
   * - **cert**
   * - **prefer**
   * - **verify-ca**
   * - **verify-full**: Supported by ApsaraDB RDS for PostgreSQL 12 and later.
   * 
   * @example
   * cert
   */
  replicationACL?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 7705151C-E242-55AF-9929-2A3C39D979D2
   */
  requestId?: string;
  /**
   * @remarks
   * Specifies whether the SSL certificate needs to be updated. Valid values:
   * 
   * > An SSL certificate is valid for one year. If the certificate is not updated after it expires, client programs that use encrypted connections cannot connect to the instance.
   * <details>
   * <summary>MySQL and SQL Server</summary>
   * 
   * - **No**: No update is required.
   * - **Yes**: An update is required.
   * </details>
   * 
   * <details>
   * <summary>PostgreSQL</summary>
   * 
   * - **0**: No update is required.
   * - **1**: An update is required.
   * 
   * </details>
   * 
   * @example
   * Yes
   */
  requireUpdate?: string;
  /**
   * @remarks
   * The server certificate item that needs to be updated for an ApsaraDB RDS for PostgreSQL instance with cloud disks. If an update is required, ServerCert is returned. If no update is required, this parameter is empty.
   * 
   * @example
   * ServerCert
   */
  requireUpdateItem?: string;
  /**
   * @remarks
   * The reason why the certificate needs to be updated for an ApsaraDB RDS for PostgreSQL instance with cloud disks.
   * 
   * @example
   * The server certificate is about to expire or has expired
   */
  requireUpdateReason?: string;
  /**
   * @remarks
   * The time when the server certificate was created for an ApsaraDB RDS for PostgreSQL instance with cloud disks. This parameter is valid only when CAType is set to aliyun. The time follows the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time is displayed in UTC.
   * 
   * @example
   * 2024-06-16T08:16:43Z
   */
  SSLCreateTime?: string;
  /**
   * @remarks
   * The SSL encryption status. Valid values:
   * <details>
   * <summary>MySQL and SQL Server</summary>
   * 
   * - **Yes**: Enabled.
   * - **No**: Disabled.
   * </details>
   * 
   * <details>
   * <summary>PostgreSQL</summary>
   * 
   * - **on**: Enabled.
   * - **off**: Disabled.
   * 
   * </details>
   * 
   * @example
   * Yes
   */
  SSLEnabled?: string;
  /**
   * @remarks
   * The expiration time of the SSL certificate. The time follows the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time is displayed in UTC.
   * 
   * @example
   * 2025-06-16T08:16:43Z
   */
  SSLExpireTime?: string;
  /**
   * @remarks
   * The URL of the CA certificate that issued the server certificate for an ApsaraDB RDS for PostgreSQL instance with cloud disks.
   * 
   * @example
   * https://example.com/rds/server-ca.pem
   */
  serverCAUrl?: string;
  /**
   * @remarks
   * The content of the server certificate for an ApsaraDB RDS for PostgreSQL instance with cloud disks.
   * 
   * @example
   * -----BEGIN CERTIFICATE-----MIID*****QqEP-----END CERTIFICATE-----
   */
  serverCert?: string;
  /**
   * @remarks
   * The private key of the server certificate for an ApsaraDB RDS for PostgreSQL instance with cloud disks.
   * 
   * @example
   * -----BEGIN PRIVATE KEY-----MIIE****ihfg==-----END PRIVATE KEY-----
   */
  serverKey?: string;
  /**
   * @remarks
   * The specified [minimum TLS version](https://help.aliyun.com/document_detail/95715.html) for an ApsaraDB RDS for SQL Server instance. Valid values: 1.0, 1.1, and 1.2.
   * 
   * @example
   * 1.1
   */
  tlsVersion?: string;
  static names(): { [key: string]: string } {
    return {
      ACL: 'ACL',
      CAType: 'CAType',
      clientCACert: 'ClientCACert',
      clientCACertExpireTime: 'ClientCACertExpireTime',
      clientCertRevocationList: 'ClientCertRevocationList',
      connectionString: 'ConnectionString',
      forceEncryption: 'ForceEncryption',
      lastModifyStatus: 'LastModifyStatus',
      modifyStatusReason: 'ModifyStatusReason',
      replicationACL: 'ReplicationACL',
      requestId: 'RequestId',
      requireUpdate: 'RequireUpdate',
      requireUpdateItem: 'RequireUpdateItem',
      requireUpdateReason: 'RequireUpdateReason',
      SSLCreateTime: 'SSLCreateTime',
      SSLEnabled: 'SSLEnabled',
      SSLExpireTime: 'SSLExpireTime',
      serverCAUrl: 'ServerCAUrl',
      serverCert: 'ServerCert',
      serverKey: 'ServerKey',
      tlsVersion: 'TlsVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ACL: 'string',
      CAType: 'string',
      clientCACert: 'string',
      clientCACertExpireTime: 'string',
      clientCertRevocationList: 'string',
      connectionString: 'string',
      forceEncryption: 'string',
      lastModifyStatus: 'string',
      modifyStatusReason: 'string',
      replicationACL: 'string',
      requestId: 'string',
      requireUpdate: 'string',
      requireUpdateItem: 'string',
      requireUpdateReason: 'string',
      SSLCreateTime: 'string',
      SSLEnabled: 'string',
      SSLExpireTime: 'string',
      serverCAUrl: 'string',
      serverCert: 'string',
      serverKey: 'string',
      tlsVersion: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

