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
        features: ['properties.caret-animation'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          caret-animation: manual;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.caret-animation.manual',
        '"manual" value specified as caret-animation',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caret-animation',
      ),
    },
  ],
});
