// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSourceModelsRequest extends $dara.Model {
  /**
   * @remarks
   * The start position of the query.
   * 
   * @example
   * 0
   */
  offset?: number;
  /**
   * @remarks
   * The filter keyword for the project name. It is case-insensitive and matches substrings. Passing the full name also yields a match. If not specified, the results are not filtered by project name.
   * 
   * @example
   * example-project
   */
  projectName?: string;
  /**
   * @remarks
   * The region ID used for exact filtering.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The number of SourceModels to return per page. Valid values: 1 to 500.
   * 
   * @example
   * 100
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      offset: 'offset',
      projectName: 'projectName',
      regionId: 'regionId',
      size: 'size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      offset: 'number',
      projectName: 'string',
      regionId: 'string',
      size: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

