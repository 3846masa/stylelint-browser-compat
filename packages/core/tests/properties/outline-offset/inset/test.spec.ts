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
        features: ['properties.outline-offset'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          outline-offset: inset;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.outline-offset.inset',
        '"inset" value specified as outline-offset',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-offset',
      ),
    },
  ],
});
