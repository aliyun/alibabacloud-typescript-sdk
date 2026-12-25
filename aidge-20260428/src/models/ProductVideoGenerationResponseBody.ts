// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ProductVideoGenerationResponseBodyData extends $dara.Model {
  /**
   * @example
   * AUTO_PLAN
   */
  route?: string;
  /**
   * @example
   * PENDING
   */
  status?: string;
  /**
   * @example
   * task_778fa8bd21804828a5d147050e30edac
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      route: 'route',
      status: 'status',
      taskId: 'task_id',
    };
  }

  static types(): { [key: string]: any } {
    return {
      route: 'string',
      status: 'string',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ProductVideoGenerationResponseBody extends $dara.Model {
  /**
   * @example
   * success
   */
  code?: string;
  data?: ProductVideoGenerationResponseBodyData;
  /**
   * @example
   * Task submitted
   */
  message?: string;
  /**
   * @example
   * 70CBEFDF-BB17-1EB3-8A21-569F3124738F
   */
  requestId?: string;
  /**
   * @example
   * True
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ProductVideoGenerationResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

