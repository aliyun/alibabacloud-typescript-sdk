// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAttestorRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the attestor.
   * > Note: This parameter is actually required. If it is not provided, the API returns InvalidParam (HTTP 400) with the error message "The parameter Name should not be empty".
   * 
   * @example
   * attestor-auto-ad5316
   */
  name?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The source IP address of the request. You do not need to specify this parameter. The system automatically retrieves it.
   * 
   * @example
   * 1.2.XXX.XXX
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      resourceOwnerId: 'ResourceOwnerId',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      resourceOwnerId: 'number',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

