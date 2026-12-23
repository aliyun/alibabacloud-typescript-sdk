// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OctreeOption extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to downsample the point cloud file. Valid values:
   * 
   * - true: Downsamples the point cloud file. The coordinates of the center point of a voxel replace the coordinates of all points within the voxel, and the color is represented by the average color of all points within the voxel. In this case, PointResolution does not take effect.
   * - false: Performs detail encoding to encode the specific coordinates and colors within a voxel. This is implemented by calculating the offset of each point in the voxel from the lower-left corner of the voxel and using integer division by PointResolution to obtain integer coordinates. For colors, the color residual of each point relative to the average color within the voxel is encoded.
   * 
   * @example
   * false
   */
  doVoxelGridDownDownSampling?: boolean;
  /**
   * @remarks
   * Currently, the octree only supports pcl. Default value: pcl.
   * 
   * @example
   * pcl
   */
  libraryName?: string;
  /**
   * @remarks
   * The minimum block size for octree partitioning, which is the edge length of a voxel. Default value: 0.01.
   * 
   * @example
   * 0.01
   */
  octreeResolution?: number;
  /**
   * @remarks
   * The point cloud resolution. This variable determines the precision of point coordinates during encoding. Default value: 0.01.
   * 
   * @example
   * 0.01
   */
  pointResolution?: number;
  static names(): { [key: string]: string } {
    return {
      doVoxelGridDownDownSampling: 'DoVoxelGridDownDownSampling',
      libraryName: 'LibraryName',
      octreeResolution: 'OctreeResolution',
      pointResolution: 'PointResolution',
    };
  }

  static types(): { [key: string]: any } {
    return {
      doVoxelGridDownDownSampling: 'boolean',
      libraryName: 'string',
      octreeResolution: 'number',
      pointResolution: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

