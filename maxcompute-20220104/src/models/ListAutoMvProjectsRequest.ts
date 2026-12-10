// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAutoMvProjectsRequest extends $dara.Model {
  /**
   * @remarks
   * The pagination cursor. Use the marker returned from the previous page. Omit this parameter for the first query.
   * 
   * @example
   * example_next_marker
   */
  marker?: string;
  /**
   * @remarks
   * The maximum number of projects to return per page. The value must be a positive integer. Default value: 10.
   * 
   * @example
   * 10
   */
  maxItem?: number;
  /**
   * @remarks
   * The prefix of the project name.
   * 
   * @example
   * example
   */
  prefix?: string;
  static names(): { [key: string]: string } {
    return {
      marker: 'marker',
      maxItem: 'maxItem',
      prefix: 'prefix',
    };
  }

  static types(): { [key: string]: any } {
    return {
      marker: 'string',
      maxItem: 'number',
      prefix: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

