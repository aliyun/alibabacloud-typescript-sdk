// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInfrastructuresResponseBodyInfrastructuresInfrastructure extends $dara.Model {
  errno?: string;
  infrastructureId?: string;
  ipAddress?: string;
  name?: string;
  status?: string;
  type?: string;
  static names(): { [key: string]: string } {
    return {
      errno: 'Errno',
      infrastructureId: 'InfrastructureId',
      ipAddress: 'IpAddress',
      name: 'Name',
      status: 'Status',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errno: 'string',
      infrastructureId: 'string',
      ipAddress: 'string',
      name: 'string',
      status: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeInfrastructuresResponseBodyInfrastructures extends $dara.Model {
  infrastructure?: DescribeInfrastructuresResponseBodyInfrastructuresInfrastructure[];
  static names(): { [key: string]: string } {
    return {
      infrastructure: 'infrastructure',
    };
  }

  static types(): { [key: string]: any } {
    return {
      infrastructure: { 'type': 'array', 'itemType': DescribeInfrastructuresResponseBodyInfrastructuresInfrastructure },
    };
  }

  validate() {
    if(Array.isArray(this.infrastructure)) {
      $dara.Model.validateArray(this.infrastructure);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeInfrastructuresResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  code?: string;
  infrastructures?: DescribeInfrastructuresResponseBodyInfrastructures;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 2
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 32AC7E7F-5484-548D-8D3F-905238B75080
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * True
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      infrastructures: 'Infrastructures',
      message: 'Message',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      infrastructures: DescribeInfrastructuresResponseBodyInfrastructures,
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.infrastructures && typeof (this.infrastructures as any).validate === 'function') {
      (this.infrastructures as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

