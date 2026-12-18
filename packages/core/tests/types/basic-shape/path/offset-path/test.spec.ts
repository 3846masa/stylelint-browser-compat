/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    { allow: { features: ['types', 'types.basic-shape', 'types.basic-shape.path'] }, browserslist: 'ie 8' },
  ],
  reject: [
    {
      code: stripIndent`
        #id { offset-path: path("M0 0"); }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 18,
      message: messages.rejected(
        'properties.offset-path',
        '"offset-path" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-path',
      ),
    },
    {
      code: stripIndent`
        #id { offset-path: path("M0 0"); }
      `,
      line: 1,
      column: 20,
      endLine: 1,
      endColumn: 32,
      message: messages.rejected(
        'properties.offset-path.basic_shape',
        'basic shape for offset-path',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-path',
      ),
    },
    {
      code: stripIndent`
        #id { offset-path: path("M0 0"); }
      `,
      line: 1,
      column: 20,
      endLine: 1,
      endColumn: 32,
      message: messages.rejected(
        'types.basic-shape.path.offset-path',
        'path() function in offset-path',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-path',
      ),
    },
  ],
});
