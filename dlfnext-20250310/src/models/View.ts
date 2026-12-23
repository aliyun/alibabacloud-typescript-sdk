// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ViewSchema } from "./ViewSchema";


export class View extends $dara.Model {
  /**
   * @remarks
   * The creation time.
   */
  createdAt?: number;
  /**
   * @remarks
   * The creator.
   */
  createdBy?: string;
  /**
   * @remarks
   * The UUID of the view.
   */
  id?: string;
  /**
   * @remarks
   * The name of the view.
   */
  name?: string;
  /**
   * @remarks
   * The owner of the view.
   */
  owner?: string;
  /**
   * @remarks
   * The view schema.
   */
  schema?: ViewSchema;
  /**
   * @remarks
   * The time of the last update.
   */
  updatedAt?: number;
  /**
   * @remarks
   * The user who last updated the view.
   */
  updatedBy?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      createdBy: 'createdBy',
      id: 'id',
      name: 'name',
      owner: 'owner',
      schema: 'schema',
      updatedAt: 'updatedAt',
      updatedBy: 'updatedBy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'number',
      createdBy: 'string',
      id: 'string',
      name: 'string',
      owner: 'string',
      schema: ViewSchema,
      updatedAt: 'number',
      updatedBy: 'string',
    };
  }

  validate() {
    if(this.schema && typeof (this.schema as any).validate === 'function') {
      (this.schema as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

