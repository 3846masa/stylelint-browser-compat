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
        features: ['properties.border-inline-end'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-inline-end: dashed;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.border-inline-end.dashed',
        '"dashed" value specified as border-inline-end',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end',
      ),
    },
  ],
});
