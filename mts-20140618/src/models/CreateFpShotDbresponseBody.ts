// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateFpShotDBResponseBodyFpShotDB extends $dara.Model {
  /**
   * @remarks
   * The configuration of the DNA library.
   * 
   * @example
   * null
   */
  config?: string;
  /**
   * @remarks
   * The description of the DNA library.
   * 
   * @example
   * This is a text DNA library
   */
  description?: string;
  /**
   * @remarks
   * The ID of the DNA library. Save this ID for subsequent calls to related operations.
   * 
   * @example
   * 88c6ca184c0e47098a5b665e2a12****
   */
  fpDBId?: string;
  /**
   * @remarks
   * The model ID of the DNA library.
   * 
   * @example
   * 11
   */
  modelId?: number;
  /**
   * @remarks
   * The name of the DNA library.
   * 
   * @example
   * example-name-****
   */
  name?: string;
  /**
   * @remarks
   * The status of the DNA library. After the DNA library is created, the default status is **offline**. The status automatically transforms to **active** after spooling is complete.
   * 
   * @example
   * offline
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'Config',
      description: 'Description',
      fpDBId: 'FpDBId',
      modelId: 'ModelId',
      name: 'Name',
      state: 'State',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: 'string',
      description: 'string',
      fpDBId: 'string',
      modelId: 'number',
      name: 'string',
      state: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateFpShotDBResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the DNA library.
   */
  fpShotDB?: CreateFpShotDBResponseBodyFpShotDB;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 25818875-5F78-4A13-BEF6-D7393642CA58
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      fpShotDB: 'FpShotDB',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fpShotDB: CreateFpShotDBResponseBodyFpShotDB,
      requestId: 'string',
    };
  }

  validate() {
    if(this.fpShotDB && typeof (this.fpShotDB as any).validate === 'function') {
      (this.fpShotDB as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

