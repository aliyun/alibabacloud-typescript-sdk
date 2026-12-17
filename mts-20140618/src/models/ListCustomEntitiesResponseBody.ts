// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCustomEntitiesResponseBodyCustomEntitiesCustomEntity extends $dara.Model {
  customEntityId?: string;
  customEntityInfo?: string;
  customEntityName?: string;
  static names(): { [key: string]: string } {
    return {
      customEntityId: 'CustomEntityId',
      customEntityInfo: 'CustomEntityInfo',
      customEntityName: 'CustomEntityName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customEntityId: 'string',
      customEntityInfo: 'string',
      customEntityName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCustomEntitiesResponseBodyCustomEntities extends $dara.Model {
  customEntity?: ListCustomEntitiesResponseBodyCustomEntitiesCustomEntity[];
  static names(): { [key: string]: string } {
    return {
      customEntity: 'CustomEntity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customEntity: { 'type': 'array', 'itemType': ListCustomEntitiesResponseBodyCustomEntitiesCustomEntity },
    };
  }

  validate() {
    if(Array.isArray(this.customEntity)) {
      $dara.Model.validateArray(this.customEntity);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCustomEntitiesResponseBody extends $dara.Model {
  customEntities?: ListCustomEntitiesResponseBodyCustomEntities;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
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
   * The unique ID of the request.
   * 
   * @example
   * 580e8ce3-3b80-44c5-9f3f-36ac3cc5bdd5
   */
  requestId?: string;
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
      customEntities: 'CustomEntities',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customEntities: ListCustomEntitiesResponseBodyCustomEntities,
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.customEntities && typeof (this.customEntities as any).validate === 'function') {
      (this.customEntities as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

