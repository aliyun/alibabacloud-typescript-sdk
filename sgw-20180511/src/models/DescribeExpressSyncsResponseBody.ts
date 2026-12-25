// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeExpressSyncsResponseBodyExpressSyncsExpressSync extends $dara.Model {
  bucketName?: string;
  bucketPrefix?: string;
  bucketRegion?: string;
  description?: string;
  expressSyncId?: string;
  mnsTopic?: string;
  name?: string;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'BucketName',
      bucketPrefix: 'BucketPrefix',
      bucketRegion: 'BucketRegion',
      description: 'Description',
      expressSyncId: 'ExpressSyncId',
      mnsTopic: 'MnsTopic',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketName: 'string',
      bucketPrefix: 'string',
      bucketRegion: 'string',
      description: 'string',
      expressSyncId: 'string',
      mnsTopic: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeExpressSyncsResponseBodyExpressSyncs extends $dara.Model {
  expressSync?: DescribeExpressSyncsResponseBodyExpressSyncsExpressSync[];
  static names(): { [key: string]: string } {
    return {
      expressSync: 'ExpressSync',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expressSync: { 'type': 'array', 'itemType': DescribeExpressSyncsResponseBodyExpressSyncsExpressSync },
    };
  }

  validate() {
    if(Array.isArray(this.expressSync)) {
      $dara.Model.validateArray(this.expressSync);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeExpressSyncsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code. A status code of 200 indicates that the request is successful.
   * 
   * @example
   * 200
   */
  code?: string;
  expressSyncs?: DescribeExpressSyncsResponseBodyExpressSyncs;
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
   * 50DE1383-D4A1-433C-98A6-459C1830A888
   */
  requestId?: string;
  /**
   * @remarks
   * The request result. Valid values:
   *  - true: Yes.
   *  - false: No.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      expressSyncs: 'ExpressSyncs',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      expressSyncs: DescribeExpressSyncsResponseBodyExpressSyncs,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.expressSyncs && typeof (this.expressSyncs as any).validate === 'function') {
      (this.expressSyncs as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

