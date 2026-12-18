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
        features: ['properties', 'properties.transform'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { transform: 3d; }
      `,
      line: 1,
      column: 18,
      endLine: 1,
      endColumn: 20,
      message: messages.rejected(
        'properties.transform.3d',
        '"3d" value specified as transform',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform',
        '',
      ),
    },
  ],
});
