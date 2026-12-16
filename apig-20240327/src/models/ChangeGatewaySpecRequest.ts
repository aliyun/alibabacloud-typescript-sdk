// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChangeGatewaySpecRequest extends $dara.Model {
  /**
   * @remarks
   * The target specification must be an exclusive API gateway specification available for the current site and billing method. The system determines whether to upgrade or downgrade based on the capacity difference between the current and target specifications.
   * 
   * This parameter is required.
   * 
   * @example
   * apigw.small.x2
   */
  spec?: string;
  static names(): { [key: string]: string } {
    return {
      spec: 'spec',
    };
  }

  static types(): { [key: string]: any } {
    return {
      spec: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

