// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAssetCategoriesResponseBodyDataChildrenChildrenChildren extends $dara.Model {
  /**
   * @remarks
   * The level relative to the query starting point (starting from 1).
   * 
   * @example
   * 2
   */
  depth?: number;
  /**
   * @remarks
   * The folder description.
   * 
   * @example
   * tf-testacccn-hangzhou-name691-update
   */
  description?: string;
  /**
   * @remarks
   * The folder ID.
   * 
   * @example
   * 526524
   */
  id?: number;
  /**
   * @remarks
   * The folder name.
   * 
   * @example
   * ai-popapi-test-idor-template
   */
  name?: string;
  /**
   * @remarks
   * The folder path from the query starting point.
   * 
   * @example
   * /
   */
  path?: string;
  static names(): { [key: string]: string } {
    return {
      depth: 'Depth',
      description: 'Description',
      id: 'Id',
      name: 'Name',
      path: 'Path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      depth: 'number',
      description: 'string',
      id: 'number',
      name: 'string',
      path: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAssetCategoriesResponseBodyDataChildrenChildren extends $dara.Model {
  /**
   * @remarks
   * The list of subfolders.
   */
  children?: ListAssetCategoriesResponseBodyDataChildrenChildrenChildren[];
  /**
   * @remarks
   * The level relative to the query starting point (starting from 1).
   * 
   * @example
   * 2
   */
  depth?: number;
  /**
   * @remarks
   * The folder description.
   * 
   * @example
   * Downloading (round 1/2880)
   */
  description?: string;
  /**
   * @remarks
   * The folder ID.
   * 
   * @example
   * 526523
   */
  id?: number;
  /**
   * @remarks
   * The folder name.
   * 
   * @example
   * Intelligent Decision Vehicle Control
   */
  name?: string;
  /**
   * @remarks
   * The folder path from the query starting point.
   * 
   * @example
   * ${path}
   */
  path?: string;
  static names(): { [key: string]: string } {
    return {
      children: 'Children',
      depth: 'Depth',
      description: 'Description',
      id: 'Id',
      name: 'Name',
      path: 'Path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      children: { 'type': 'array', 'itemType': ListAssetCategoriesResponseBodyDataChildrenChildrenChildren },
      depth: 'number',
      description: 'string',
      id: 'number',
      name: 'string',
      path: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.children)) {
      $dara.Model.validateArray(this.children);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAssetCategoriesResponseBodyDataChildren extends $dara.Model {
  /**
   * @remarks
   * The list of subfolders.
   */
  children?: ListAssetCategoriesResponseBodyDataChildrenChildren[];
  /**
   * @remarks
   * The level relative to the query starting point (starting from 1).
   * 
   * @example
   * 2
   */
  depth?: number;
  /**
   * @remarks
   * The folder description.
   * 
   * @example
   * tf-testacccn-hangzhou-name531
   */
  description?: string;
  /**
   * @remarks
   * The folder ID.
   * 
   * @example
   * 526525
   */
  id?: number;
  /**
   * @remarks
   * The folder name.
   * 
   * @example
   * datasphere_dh_ods
   */
  name?: string;
  /**
   * @remarks
   * The folder path from the query starting point.
   * 
   * @example
   * bastionhost-cn-m7r1reel603
   */
  path?: string;
  static names(): { [key: string]: string } {
    return {
      children: 'Children',
      depth: 'Depth',
      description: 'Description',
      id: 'Id',
      name: 'Name',
      path: 'Path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      children: { 'type': 'array', 'itemType': ListAssetCategoriesResponseBodyDataChildrenChildren },
      depth: 'number',
      description: 'string',
      id: 'number',
      name: 'string',
      path: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.children)) {
      $dara.Model.validateArray(this.children);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAssetCategoriesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of subfolders.
   */
  children?: ListAssetCategoriesResponseBodyDataChildren[];
  /**
   * @remarks
   * The level relative to the query starting point (starting from 1).
   * 
   * @example
   * 2
   */
  depth?: number;
  /**
   * @remarks
   * The folder description.
   * 
   * @example
   * Test
   */
  description?: string;
  /**
   * @remarks
   * The folder ID.
   * 
   * @example
   * 526524
   */
  id?: number;
  /**
   * @remarks
   * The folder name.
   * 
   * @example
   * workspace-xxxx
   */
  name?: string;
  /**
   * @remarks
   * The folder path from the query starting point.
   * 
   * @example
   * /sandbox-prod/b/4/3081
   */
  path?: string;
  static names(): { [key: string]: string } {
    return {
      children: 'Children',
      depth: 'Depth',
      description: 'Description',
      id: 'Id',
      name: 'Name',
      path: 'Path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      children: { 'type': 'array', 'itemType': ListAssetCategoriesResponseBodyDataChildren },
      depth: 'number',
      description: 'string',
      id: 'number',
      name: 'string',
      path: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.children)) {
      $dara.Model.validateArray(this.children);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAssetCategoriesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The folder tree (up to 4 levels).
   */
  data?: ListAssetCategoriesResponseBodyData[];
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * UnknownError
   */
  errorMessage?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 0C1CB646-1DE4-4AD0-B4A4-7D47DD52E931
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * - **true**: The request is successful.
   * - **false**: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListAssetCategoriesResponseBodyData },
      errorCode: 'string',
      errorMessage: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

