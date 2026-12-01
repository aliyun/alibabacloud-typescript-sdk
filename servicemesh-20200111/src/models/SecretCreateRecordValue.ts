// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SecretCreateRecordValue extends $dara.Model {
  /**
   * @remarks
   * The state of the gateway secret creation. Valid values:
   * 
   * - `success`: The creation is successful.
   * 
   * - `fail`: The creation failed.
   * 
   * @example
   * success
   */
  state?: string;
  /**
   * @remarks
   * The ID of the data plane cluster.
   * 
   * @example
   * c08ba3fd1e6484b0f8cc1ad8xe10d****
   */
  clusterId?: string;
  /**
   * @remarks
   * If an error occurs, an error message is returned. If the operation is successful, this parameter is empty.
   * 
   * @example
   * timeout
   */
  message?: string;
  static names(): { [key: string]: string } {
    return {
      state: 'State',
      clusterId: 'ClusterId',
      message: 'Message',
    };
  }

  static types(): { [key: string]: any } {
    return {
      state: 'string',
      clusterId: 'string',
      message: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

