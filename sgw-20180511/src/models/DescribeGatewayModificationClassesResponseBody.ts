// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewayModificationClassesResponseBodyTargetGatewayClassesTargetGatewayClass extends $dara.Model {
  gatewayClass?: string;
  isAvailable?: boolean;
  static names(): { [key: string]: string } {
    return {
      gatewayClass: 'GatewayClass',
      isAvailable: 'IsAvailable',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayClass: 'string',
      isAvailable: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeGatewayModificationClassesResponseBodyTargetGatewayClasses extends $dara.Model {
  targetGatewayClass?: DescribeGatewayModificationClassesResponseBodyTargetGatewayClassesTargetGatewayClass[];
  static names(): { [key: string]: string } {
    return {
      targetGatewayClass: 'TargetGatewayClass',
    };
  }

  static types(): { [key: string]: any } {
    return {
      targetGatewayClass: { 'type': 'array', 'itemType': DescribeGatewayModificationClassesResponseBodyTargetGatewayClassesTargetGatewayClass },
    };
  }

  validate() {
    if(Array.isArray(this.targetGatewayClass)) {
      $dara.Model.validateArray(this.targetGatewayClass);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeGatewayModificationClassesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code. A status code of 200 indicates that the request is successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The description of the request result.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * FA8951CC-A534-425D-8705-F9A5CF9FD555
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  targetGatewayClasses?: DescribeGatewayModificationClassesResponseBodyTargetGatewayClasses;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
      targetGatewayClasses: 'TargetGatewayClasses',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
      targetGatewayClasses: DescribeGatewayModificationClassesResponseBodyTargetGatewayClasses,
    };
  }

  validate() {
    if(this.targetGatewayClasses && typeof (this.targetGatewayClasses as any).validate === 'function') {
      (this.targetGatewayClasses as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

