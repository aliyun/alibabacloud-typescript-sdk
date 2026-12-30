// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeClientCertificateForSerialNumberRequest extends $dara.Model {
  /**
   * @remarks
   * The serial numbers of the client certificates or server certificates that you want to query. Separate multiple serial numbers with commas (,).
   * 
   * > You can call the [ListClientCertificate](https://help.aliyun.com/document_detail/330884.html) operation to query the serial numbers of all client certificates and server certificates.
   * 
   * This parameter is required.
   * 
   * @example
   * 084bde9cd233f0ddae33adc438cfbbbd****
   */
  serialNumber?: string;
  static names(): { [key: string]: string } {
    return {
      serialNumber: 'SerialNumber',
    };
  }

  static types(): { [key: string]: any } {
    return {
      serialNumber: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

