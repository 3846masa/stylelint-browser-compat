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
        features: ['properties.appearance'],
      },
      browserslist: 'ie 5.5',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          appearance: progress-bar;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.appearance.progress-bar',
        '"progress-bar" value specified as appearance',
        'IE 5.5',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/appearance',
      ),
    },
  ],
});
