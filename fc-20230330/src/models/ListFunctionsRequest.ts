// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Tag } from "./Tag";


export class ListFunctionsRequest extends $dara.Model {
  /**
   * @remarks
   * The function descriptions used for filtering.
   * 
   * @example
   * test_description
   */
  description?: string;
  /**
   * @remarks
   * The version to which the function belongs. Valid values:
   * - v3: Lists only Function Compute 3.0 functions.
   * - v2: Lists only Function Compute 2.0 functions.
   * 
   * If you leave this parameter empty, both Function Compute 3.0 and Function Compute 2.0 functions are listed.
   * 
   * @example
   * v3
   */
  fcVersion?: string;
  /**
   * @remarks
   * The name of the function.
   * 
   * @example
   * example-function
   */
  functionName?: string;
  /**
   * @remarks
   * The GPU types of the functions used for filtering.
   * 
   * @example
   * fc.gpu.tesla.1
   */
  gpuType?: string;
  /**
   * @remarks
   * The number of functions to return. Minimum value: 1. Maximum value: 100.
   * 
   * @example
   * 10
   */
  limit?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * MTIzNCNhYmM=
   */
  nextToken?: string;
  /**
   * @remarks
   * The prefix of the function name.
   * 
   * @example
   * my-func
   */
  prefix?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-a1b2c3d4e5f6g7h
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The function runtimes used for filtering.
   * 
   * @example
   * python3.10
   */
  runtime?: string;
  /**
   * @remarks
   * The function tags used for filtering.
   */
  tags?: Tag[];
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      fcVersion: 'fcVersion',
      functionName: 'functionName',
      gpuType: 'gpuType',
      limit: 'limit',
      nextToken: 'nextToken',
      prefix: 'prefix',
      resourceGroupId: 'resourceGroupId',
      runtime: 'runtime',
      tags: 'tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      fcVersion: 'string',
      functionName: 'string',
      gpuType: 'string',
      limit: 'number',
      nextToken: 'string',
      prefix: 'string',
      resourceGroupId: 'string',
      runtime: 'string',
      tags: { 'type': 'array', 'itemType': Tag },
    };
  }

  validate() {
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

