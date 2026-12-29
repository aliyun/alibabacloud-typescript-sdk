// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateUploadInstanceTrusteeRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the certificate. You must specify either CertificateId or OrderId. They cannot both be empty.
   * 
   * @example
   * 18594156
   */
  certificateId?: number;
  /**
   * @remarks
   * The ID of the instance. You can obtain the instance ID by purchasing a subscription instance in the Alibaba Cloud Management Console. The format is cas_dv-cn-XXX.
   * 
   * @example
   * cas-ivauto-hqito6
   */
  instanceId?: string;
  /**
   * @remarks
   * The custom certificate name. The name can be up to 128 characters in length and can contain all types of characters, including letters, digits, and underscores.
   * > Certificate names must be unique within the same account.
   * 
   * @example
   * cert-1
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether hosting is enabled. Valid values:
   * 
   * - 1: Yes.
   * - 0: No.
   * 
   * @example
   * 1
   */
  trusteeFlag?: number;
  static names(): { [key: string]: string } {
    return {
      certificateId: 'CertificateId',
      instanceId: 'InstanceId',
      name: 'Name',
      trusteeFlag: 'TrusteeFlag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certificateId: 'number',
      instanceId: 'string',
      name: 'string',
      trusteeFlag: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

