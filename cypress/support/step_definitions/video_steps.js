import { When, Then } from 'cypress-cucumber-preprocessor/steps';
import VideoPage from '../../page-objects/video_page';

When('I click the play button on the first video', () => {
  VideoPage.getFirstVideo();
});

Then('the video should start playing', () => {
  VideoPage.isVideoPlaying().should('be.true');
});

When('I filter animes by {string}', (categoryName) => {
  VideoPage.filterByCategory(categoryName);
});

When('I click the play button on video {int}', (index) => {
  VideoPage.getVideoByIndex(index);
});

Then('I should see the list of episodes', () => {
  VideoPage.verifyEpisodesList();
});

When('I select episode {int}', (index) => {
  VideoPage.selectEpisodeByIndex(index);
});

Then('the episode should start playing', () => {
  VideoPage.isEpisodePlaying().should('be.true');
});


