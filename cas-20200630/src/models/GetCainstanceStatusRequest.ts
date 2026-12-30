// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCAInstanceStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the client certificate or server certificate that you want to query.
   * 
   * > You can call the [ListClientCertificate](https://help.aliyun.com/document_detail/330884.html) operation to query the unique identifiers of all client certificates and server certificates.
   * 
   * Note: You must specify at least one of the InstanceId and Identifier parameters. If neither parameter is specified, the API returns the 400 MissingParameter.instanceId/identifier error.
   * 
   * By specifying the Identifier parameter of a client certificate or server certificate, you can query the status information of the private CA instance that issued the certificate.
   * 
   * @example
   * 160ae6bb538d538c70c01f81dcf2****
   */
  identifier?: string;
  /**
   * @remarks
   * The ID of the private CA instance that you want to query.
   * 
   * > After you purchase a private CA instance from the [Digital Certificate Management Service console](https://yundun.console.aliyun.com/?p=cas#/pca/rootlist), you can obtain the ID of the private CA instance by viewing the **details** of the private CA instance on the **Private Certificates** page.
   * 
   * Note: You must specify at least one of the InstanceId and Identifier parameters. If neither parameter is specified, the API returns the 400 MissingParameter.instanceId/identifier error.
   * 
   * @example
   * cas-member-0hmi****
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      identifier: 'Identifier',
      instanceId: 'InstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      identifier: 'string',
      instanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

