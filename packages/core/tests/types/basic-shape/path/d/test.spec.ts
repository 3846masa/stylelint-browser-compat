/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['types', 'types.basic-shape', 'types.basic-shape.path'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { d: path("M0 0"); }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 8,
      message: messages.rejected(
        'properties.d',
        '"d" property',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/d',
        '',
      ),
    },
    {
      code: stripIndent`
        #id { d: path("M0 0"); }
      `,
      line: 1,
      column: 10,
      endLine: 1,
      endColumn: 22,
      message: messages.rejected(
        'types.basic-shape.path.d',
        'path() function in d',
        'IE 8. See https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/d',
        '',
      ),
    },
  ],
});
