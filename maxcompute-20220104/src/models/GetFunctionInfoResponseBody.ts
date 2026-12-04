// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetFunctionInfoResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The class path that implements the function.
   * 
   * @example
   * com.example.udf.ExampleFunction
   */
  class?: string;
  /**
   * @remarks
   * The creation time of the function. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1793520000000
   */
  creationTime?: number;
  /**
   * @remarks
   * The display name that consists of the project, schema, and function name.
   * 
   * @example
   * EXAMPLE_PROJECT.EXAMPLE_SCHEMA.example_function
   */
  displayName?: string;
  /**
   * @remarks
   * The function name.
   * 
   * @example
   * example_function
   */
  name?: string;
  /**
   * @remarks
   * The account identifier of the object owner.
   * 
   * @example
   * 1234567890123456
   */
  owner?: string;
  /**
   * @remarks
   * The list of full names of resources referenced by the function, returned as strings.
   * 
   * @example
   * [example_project.example_schema.example.jar]
   */
  resources?: string;
  /**
   * @remarks
   * The name of the target schema.
   * 
   * @example
   * example_schema
   */
  schema?: string;
  static names(): { [key: string]: string } {
    return {
      class: 'class',
      creationTime: 'creationTime',
      displayName: 'displayName',
      name: 'name',
      owner: 'owner',
      resources: 'resources',
      schema: 'schema',
    };
  }

  static types(): { [key: string]: any } {
    return {
      class: 'string',
      creationTime: 'number',
      displayName: 'string',
      name: 'string',
      owner: 'string',
      resources: 'string',
      schema: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFunctionInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The metadata of the objective function.
   */
  data?: GetFunctionInfoResponseBodyData;
  /**
   * @remarks
   * The request ID of the call. You can use this ID to query request logs and troubleshoot issues.
   * 
   * @example
   * A9E5C7F4-42AC-4FFA-9019-B6B2B57983EF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetFunctionInfoResponseBodyData,
      requestId: 'string',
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

